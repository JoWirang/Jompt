# SPESIFIKASI REPLIKA — Vespera Press (vesperapress.example)
# URL: https://vesperapress.example
# JENIS SITUS: Company profile / e-commerce (hardware home-cloud + OS)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch live site). Fase 0: 22 Nov 2026, 21:20–21:44 WIB (browser)
# Catatan: TIDAK ADA nilai hex atau nama font yang dipublikasikan Vespera Press di situsnya
# (ditegaskan di catatan Tole). Semua hex di bawah ini adalah PERKIRAAN VISUAL dari
# deskripsi, BUKAN nilai dari stylesheet — ditandai di tiap tempat muncul.
# Sumber: ~/workspace/handoff-tole-98-sites/godly/13-umbrel/prompt.md (catatan Fase 1 Tole)
# dan ~/workspace/replika-website-tole/godly-fase-0-batch2-2026-11-22.md (Fase 0, §2 Vespera Press).
# PENTING: entri galeri Godly mengkurasi Vespera Press apa adanya; spesifikasi ini mengikuti
# LIVE SITE SAAT INI (22 Nov 2026). Konflik Tole-vs-Fase 0 dicatat di section 12 dan
# build mengikuti FASE 0 (observasi live langsung, paling baru).

---

## 1. IDENTITAS
- Nama situs: Vespera Press
- URL: https://vesperapress.example
- JENIS SITUS: Company profile / e-commerce — hardware home-cloud (Vespera Press Home, Vespera Press Pro) + sistem operasi home-cloud (umbrelOS) + App Store. Situs marketing yang menjual perangkat dan mengarahkan ke OS gratis untuk hardware sendiri.
- Judul halaman (title tag): tidak tercatat di kedua sumber — lihat section 12.
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026; Fase 0: 22 Nov 2026, 21:20–21:44 WIB.
- Sumber observasi: catatan Fase 1 Tole ditulis dari text/DOM fetch live homepage (bukan screenshot visual) ditambah laporan pihak ketiga yang ditandai sebagai third-party; Fase 0 dari pembukaan homepage dan halaman anak di browser.

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page), bukan satu halaman.
- Nav atas (terverifikasi di Fase 0, browser): Products, Pricing, Compare, Docs, Support, Download, Community.
  - Apakah "Products" punya dropdown dan apa isinya TIDAK tercatat — lihat section 12. Tautan produk yang terverifikasi dari peta situs: Vespera Press Home, Pro, umbrelOS, App Store.
- Halaman utama + URL:
  - Homepage: https://vesperapress.example (/)
  - Vespera Press Home: https://vesperapress.example
  - Vespera Press Pro: https://vesperapress.example
  - umbrelOS: https://vesperapress.example
  - App Store: https://vesperapress.example
  - Pricing: https://vesperapress.example
  - Compare: https://vesperapress.example
  - Docs: https://vesperapress.example
  - Support: https://vesperapress.example
  - Plus: forum komunitas, Discord, GitHub, Bitcoin, Vespera Press Cloud (tertaut dari footer/nav — URL persis tidak tercatat).
- Halaman login/paywall: TIDAK ADA login/paywall yang terlihat (Fase 0).
- Urutan replikasi (per Fase 0): homepage, Vespera Press Home, umbrelOS, Pricing. Pada pass ini yang dibangun: homepage + Vespera Press Home + umbrelOS + Pricing (kerangka). Halaman Pro, App Store, Compare, Docs, Support tidak dibangun pada pass ini (isi tidak tercatat — lihat section 12).
- Sifat konten: sebagian besar konten marketing STATIS, dengan video produk: video rotation preview, video Keynote berdurasi 10:53, video umbrelOS 1.0 (Fase 0). TIDAK ADA video yang terputar/diamati isinya saat Fase 0 — semua video hanya penanda di replika, jangan dikarang isinya. Tidak ada audio, peta, atau konten 3D yang teramati. Bahasa: Inggris saja seperti yang teramati — tidak ditemukan pemilih bahasa. Tema: PER HALAMAN, bukan se-situs — homepage TERANG; halaman Vespera Press Home dan umbrelOS GELAP; tidak ada toggle tema eksplisit yang terlihat (Fase 0). Ini KONFLIK dengan catatan Tole yang menyebut tema gelap di seluruh situs — lihat section 12; build mengikuti Fase 0.

## 3. PALET WARNA (PERKIRAAN VISUAL — bukan nilai observasi, bukan dari stylesheet)
- TIDAK ADA hex yang dipublikasikan Vespera Press di situsnya (ditegaskan catatan Tole). Semua hex di bawah ini adalah PERKIRAAN VISUAL dari deskripsi teks, ditandai sebagai perkiraan.
- Homepage (terang, per Fase 0): latar putih/putih hangat (perkiraan visual: #ffffff, dengan panel abu sangat muda perkiraan #f7f7f5); teks utama hitam/near-black (perkiraan: #111111); body copy abu gelap (perkiraan: #555555).
- Halaman Vespera Press Home dan umbrelOS (gelap, per Fase 0): canvas near-black, bukan hitam murni (perkiraan visual: #0a0a0b); headline putih (perkiraan: #ffffff); body copy abu muted (perkiraan: #9a9a9a).
- Aksen: restrained — satu-satunya elemen saturasi adalah gambar transisi gradien multi-warna yang lembut di antara section (perkiraan visual: gradien lembut ungu–biru–oranye muda; warna persis tidak tercatat). Tidak ada warna aksen tombol yang tercatat.
- Fotografi produk: warna hangat dan natural — perangkat matte gelap, aluminium CNC-milled, kayu American Walnut (cokelat hangat) pada Vespera Press Pro.
- Tidak ada warna lain yang tercatat. Tidak ada nilai hex lain yang ditambahkan.

## 4. TIPOGRAFI
- Satu keluarga sans-serif yang bersih di seluruh situs. Nama font TIDAK dipublikasikan dan TIDAK terverifikasi — jangan karang nama font. (Catatan Tole menyarankan Inter atau grotesque serupa sebagai pengganti — itu saran pengganti, bukan nama font situs.)
- Headline: besar, bold, tight, sentence-case, nada percakapan ("Your cloud, in your home.", "Home Cloud OS that's just chef's kiss"). Berat headline TERAMATI sebagai bold — jangan dibuat extra-bold/heavy.
- Body copy: regular weight, baris pendek.
- Label mikro: huruf kapital kecil untuk tag produk (mis. "NEW" pada "umbrelOS 2.0 NEW").
- Tidak ada serif. Tidak ada ukuran px/line-height yang tercatat — jangan karang angka.
- Radius sudut: tidak tercatat. Bayangan: tidak tercatat. Divider: tidak tercatat.

## 5. LAYOUT UMUM
- Homepage terang, satu kolom terpusat; kartu produk berfoto besar; satu pita gradien lembut sebagai transisi antar section.
- Halaman Vespera Press Home dan umbrelOS gelap, dengan tema per halaman (bukan toggle).
- Konsistensi tinggi menurut catatan Tole: satu canvas per halaman, satu suara headline, satu pola kartu, kartu yang dipimpin fotografi.
- Lebar maksimum container, padding sisi, jarak antar-section: TIDAK tercatat di kedua sumber — lihat section 12.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah, menurut catatan Tole — urutan ini dari text fetch, bukan dari pengamatan visual berurutan; lihat section 12):
1. Header / nav (Products, Pricing, Compare, Docs, Support, Download, Community)
2. Hero — "Your cloud, in your home." + video rotation preview (lokasi persis video tidak tercatat)
3. Capability strip — tiga baris kemampuan
4. Product cards — Vespera Press Home, Vespera Press Pro, umbrelOS 2.0 NEW, Vespera Press App Store
5. Press strip — "As seen on"
6. OS deep-dive — "Introducing umbrelOS 2.0"
7. App picker — "Whatever you rent from the cloud, run it at home."
8. App Store showcase — "Vespera Press App Store" / "An App Store for your own cloud."
9. Paths — "Choose your path"
10. Social proof — "Loved by the people who run one."
11. Footer — tiga kolom (Products, Community, Company)

Halaman Vespera Press Home (/umbrel-home, gelap):
1. Header / nav (gelap)
2. Hero — "One home server, many jobs." + harga (dari $349; $379 untuk 2 TB)
3. Isi lanjutan halaman TIDAK tercatat — lihat section 12
4. Footer

Halaman umbrelOS (/umbrelos, gelap):
1. Header / nav (gelap)
2. Hero — "A beautiful OS for your home server."
3. Isi lanjutan halaman TIDAK tercatat — lihat section 12
4. Footer

Halaman Pricing (/pricing):
1. Header / nav
2. Isi halaman TIDAK tercatat — dibangun sebagai kerangka (lihat section 12)
3. Footer

Halaman lain (Pro, App Store, Compare, Docs, Support): isi tidak tercatat; tidak dibangun pada pass ini.

## 7. PER SECTION
### 7.1 Header / nav
- Tautan nav (verbatim, urutan menurut Fase 0): Products, Pricing, Compare, Docs, Support, Download, Community.
- Logo: bentuk/teks logo TIDAK tercatat di kedua sumber — lihat section 12. Di replika, logo ditampilkan sebagai teks "Vespera Press" (nama situs) dan ditandai sebagai pendekatan.
- Tidak tercatat: tombol CTA di header, kolom pencarian, ikon keranjang/akun, pengalih bahasa, toggle tema. Perilaku header saat scroll (fixed? menyusut? hilang?) TIDAK tercatat — lihat section 12.
- Catatan Tole: "header nav labels were not captured" pada text fetch — label nav di atas berasal dari Fase 0 (browser live).

### 7.2 Hero (homepage, TERANG)
- Headline (verbatim): "Your cloud, in your home."
- Baris kedua (verbatim): "The cloud is just someone else's computer. Vespera Press is yours."
- Subhead — KONFLIK ANTAR SUMBER (lihat section 12). Build mengikuti Fase 0 (observasi browser live, paling baru):
  - "Vespera Press backs up your photos, keeps your files, streams your movies and runs your AI and your Bitcoin — all on a beautiful little device in your home."
  - Versi catatan Tole (text fetch): "Vespera Press backs up your photos, keeps your files, streams your movies and runs your AI and your Bitcoin node, all from your living room instead of a data center."
- Baris penutup (verbatim, dari catatan Tole; TIDAK muncul di ringkasan Fase 0 — lihat section 12): "You've been renting your digital life. Time to own it."
- Video rotation preview ada di area hero/produk (per Fase 0) — TIDAK terputar saat observasi; isi video tidak tercatat. Di replika: penanda video, bukan pemutar yang memutar konten karangan.
- TIDAK ADA tombol CTA yang tercatat di hero di kedua sumber — jangan tambah tombol (lihat section 11).

### 7.3 Capability strip (homepage)
- Tiga baris pendek (verbatim, dari catatan Tole):
  - "Every photo, file, and video on hardware you can touch"
  - "Run Hermes Agent, OpenClaw, and Ollama on your own machine"
  - "Your own Bitcoin node, with your wallets connected to it"
- Format tampilan strip (tiga kolom? satu kolom? ikon?) TIDAK tercatat — lihat section 12.

### 7.4 Product cards (homepage)
- Pola: kartu produk dengan fotografi perangkat besar. Empat kartu:
  - "Vespera Press Home" — "Palm-sized home cloud. Up to 4TB storage for your files, photos, media, AI agents, Bitcoin node, and more. Plug it in, and the cloud moves in with you."
    - Harga pada kartu — KONFLIK (lihat section 12). Build mengikuti Fase 0: "From $349" (dan "$379" untuk varian 2 TB, per Fase 0). Catatan Tole: live page hanya menunjukkan label "From" tanpa angka pada text fetch; harga third-party ($599 1TB–$949 4TB) TIDAK dipakai di build.
  - "Vespera Press Pro" — "The ultimate home cloud. 4x NVMe SSD slots for up to 32TB storage in a CNC-milled aluminum chassis, framed in American Walnut wood. That's Vespera Press Pro."
    - Harga pada kartu: tidak tercatat di Fase 0; catatan Tole: hanya label "From" tanpa angka. Di replika: label "From" saja, tanpa angka — jangan tambah harga third-party ($699–$1,899).
  - "umbrelOS 2.0" + tag "NEW" — "Home cloud OS that just works. Open a web browser. Go to Vespera Press.local. Upload your files, install apps, manage storage, and run your world. No technical knowledge required."
  - "Vespera Press App Store" — "Hundreds of apps, one click each. Photos, media, AI agents / LLMs, Bitcoin node, automation: the ever-growing collection of the best self-hosted software, installed in a click."
- Foto produk berhak cipta (perangkat Home, Pro berbingkai walnut, screenshot OS): tidak bisa disalin mentah — replika memakai stand-in bentuk perangkat + gradien, dicatat sebagai perbedaan di laporan verifikasi.

### 7.5 Press strip (homepage)
- Label (verbatim): "As seen on"
- Nama/logo publikasi TIDAK tertangkap dalam text fetch Tole dan tidak tercatat di Fase 0 — jangan karang nama publikasi. Di replika: label + penanda.

### 7.6 OS deep-dive (homepage)
- Label (verbatim): "Introducing umbrelOS 2.0"
- Headline (verbatim): "Home Cloud OS that's just chef's kiss"
- Baris (verbatim):
  - "No keyboard or display required. Access umbrelOS from any web browser on your phone, tablet, or computer."
  - "Your own cloud, right in your web browser on any device."
- Gambar transisi gradien lembut multi-warna memisahkan/mengiringi section ini (per catatan Tole).
- Video umbrelOS 1.0 dan video Keynote 10:53 ada di situs (per Fase 0) — lokasi persis dan isinya TIDAK tercatat; tidak terputar saat Fase 0. Di replika: penanda video di section ini, tanpa isi karangan.

### 7.7 App picker (homepage)
- Heading (verbatim): "Whatever you rent from the cloud, run it at home."
- Subhead (verbatim): "Pick one to see the apps people run for it."
- Kategori picker dan daftar aplikasi per kategori TIDAK tertangkap dalam text fetch Tole — JANGAN dikarang. (Kategori "Photos, Files, Media, AI agents, Bitcoin, Automation" yang muncul di generation prompt format lama Tole adalah KARANGAN dari prompt itu, bukan hasil observasi — TIDAK dipakai di build.)
- Di replika: heading + subhead + penanda bahwa opsi kategori tidak tercatat.

### 7.8 App Store showcase (homepage)
- Heading (verbatim): "Vespera Press App Store"
- Subhead (verbatim): "An App Store for your own cloud."
- Copy (verbatim): "Nextcloud, Immich, Jellyfin, Home Assistant, OpenClaw and 300 more. One click to install, on hardware you own."
- Screenshot App Store yang sedang berjalan di umbrelOS: ada di situs asli (per catatan Tole) — gambar berhak cipta, di replika diganti mockup UI stand-in dari teks terekam.

### 7.9 Paths (homepage)
- Heading (verbatim): "Choose your path"
- Subhead (verbatim): "Plug it in. Go Pro. Or build it."
- Tiga jalur sebagai kartu — opsi/judul masing-masing jalur TIDAK tertangkap dalam text fetch Tole (catatan Tole: "a heading without visible options in the fetch"). Di replika, tiga kartu memakai tiga frasa verbatim dari subhead itu sendiri ("Plug it in", "Go Pro", "Or build it") sebagai judul kartu, tanpa copy tambahan yang dikarang.

### 7.10 Social proof (homepage)
- Heading (verbatim): "Loved by the people who run one."
- Subhead (verbatim): "Real posts from people who moved their digital life home."
- Isi postingan (nama, tanggal, platform, teks post) TIDAK tertangkap — jangan dikarang. Di replika: heading + subhead + penanda.
- Catatan konflik: Fase 0 mencatat "Tidak ada teks testimonial di homepage" — yang dimaksud adalah tidak ada TEKS testimonial yang teramati; heading section di atas berasal dari text fetch Tole. Lihat section 12.

### 7.11 Footer
- Tiga kolom (verbatim, menurut Fase 0):
  - Products: Vespera Press Home, Pro, umbrelOS, App Store, Support
  - Community: Forum, Discord, Reddit, X, Telegram
  - Company: GitHub, Careers, Affiliates, Legal, Partner
- Heading kolom: "Products", "Community", "Company" — sesuai nama kolom di Fase 0.
- Baris copyright / baris bawah footer (teks hak cipta, tahun): TIDAK tercatat di kedua sumber — tidak dibangun.
- Tautan lain yang disebut Fase 0 (Bitcoin, Vespera Press Cloud): URL dan posisi persis tidak tercatat — tidak dibangun sebagai tautan terpisah; lihat section 12.

### 7.12 Halaman Vespera Press Home (/umbrel-home, GELAP)
- Hero headline (verbatim): "One home server, many jobs."
- Hero subhead (verbatim): "A beautiful computer for your home that backs up your photos, keeps your files, streams your movies, runs your AI and your Bitcoin. It plugs into your router and just works."
- Harga (verbatim, per Fase 0): "From $349"; varian 2 TB "$379". (Wording label persis untuk varian 2 TB tidak tercatat verbatim — lihat section 12.)
- Isi lanjutan halaman (fitur, spesifikasi, foto, harga varian lain) TIDAK tercatat di kedua sumber — di replika hanya penanda setelah hero.

### 7.13 Halaman umbrelOS (/umbrelos, GELAP)
- Hero headline (verbatim): "A beautiful OS for your home server."
- Hero subhead (verbatim, terpotong seperti ditampilkan di Fase 0 — JANGAN dilengkapi): "umbrelOS is a fast, modern and elegant operating system for running your apps on a home server…"
- Isi lanjutan halaman TIDAK tercatat di kedua sumber — di replika hanya penanda setelah hero.

### 7.14 Halaman Pricing (/pricing)
- Isi halaman TIDAK tercatat di kedua sumber. Di replika: kerangka dengan header/footer yang sama + harga Vespera Press Home yang tercatat ("From $349"; 2 TB "$379") + penanda bahwa isi pricing lainnya tidak tercatat. Jangan karang tier/harga lain.

## 8. KOMPONEN & INTERAKSI
- Kartu produk: kartu dengan foto perangkat besar + nama + copy + label harga "From" (Vespera Press Home mengikuti Fase 0 dengan angka; Vespera Press Pro hanya "From" tanpa angka).
- App picker: pemilih kategori interaktif (JS-driven menurut catatan Tole) — opsi dan perilakunya TIDAK teramati; di replika ditampilkan statis sebagai heading + subhead + penanda. JANGAN bangun picker yang berfungsi dengan kategori karangan.
- Path chooser: tiga kartu jalur ("Plug it in" / "Go Pro" / "Or build it") — tampil statis; perilaku klik tidak teramati.
- Social-proof feed: feed postingan asli (JS-driven menurut catatan Tole) — isi tidak tertangkap; di replika hanya heading + penanda.
- Video: rotation preview, Keynote 10:53, umbrelOS 1.0 — tidak terputar saat Fase 0; di replika penanda, bukan pemutar.
- Press strip: logo publikasi sebagai gambar tanpa alternatif teks dalam fetch — di replika label + penanda.
- Animasi (terverifikasi observasi live 23 Nov 2026, §8A): carousel Highlights umbrelOS auto-maju (≥1 step dalam ≤6 detik), tombol Next cross-fade/slide + dot aktif memanjang, tab App Store (7 tab) swap panel secara instan, bottom sheet customs-duties muncul tertunda (~6 detik), hero image load (pending → decoded). Animasi yang disebut generation prompt format lama Tole (fade-in saat scroll, gradien yang "slowly shifts", foto membesar saat hover, kartu terangkat saat hover, smooth scrolling) adalah TAMBAHAN dari prompt lama, BUKAN hasil observasi — TIDAK dibangun. Scroll reveal tidak tertangkap di observasi live (section muncul sudah utuh); video rotasi produk tidak berputar dalam window 5 detik (mungkin scroll-driven — belum terkonfirmasi, perlu Chrome Jo).

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 6 gerakan. Belum teramati: 10 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Fade-in lembut saat scroll | scroll | Elemen memudar masuk saat scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta; observasi live Fase 2 batch 1, 23 Nov 2026, juga tidak menangkap fade/slide saat scroll — section muncul sudah utuh) |
| 2 | Pita gradien transisi "slowly shifts" | auto | Pita gradien transisi antar section bergeser pelan | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 3 | Foto produk membesar saat hover | hover | Foto produk membesar sedikit saat hover | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 4 | Kartu terangkat saat hover | hover | Kartu terangkat saat hover | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 5 | Smooth scrolling antar section | klik | Gulir halus antar section | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 6 | App Store tab switch (App picker / App Store showcase) | klik tab | Tab yang dipilih menggelap; panel di bawah berganti ke set aplikasi kategori itu (klik "Local AI" teramati: Local AI, AI Chatbot, dll.) instan di screenshot sesudah klik — BUKAN fade cepat seperti klaim lama; 7 tab: All apps, Photos, Local AI, Bitcoin, Media, Files, Self-hosting | selesai di screenshot sesudah klik (<~1 detik); durasi/easing persis tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, Fase 2 batch 1) — menggantikan klaim lama; lihat §12 |
| 7 | Path chooser cards lift saat hover | hover | Tiga kartu jalur ("Plug it in" / "Go Pro" / "Or build it") terangkat saat hover | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 8 | Toggle tema eksplisit | klik | Tidak ada toggle tema eksplisit; homepage terang, halaman Vespera Press Home dan umbrelOS gelap | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset) |
| 9 | Video produk (rotation preview, Keynote 10:53, umbrelOS 1.0) | auto / scroll (?) | Video rotation ("Choose your path" / Vespera Press Home): frame pixel-identical sebelum dan sesudah wait 5 detik — tidak ada rotasi terlihat dalam window itu; mungkin scroll-driven, tidak terkonfirmasi. Keynote 10:53 dan umbrelOS 1.0: tidak terputar/diamati isinya | tidak tercatat | BELUM TERAMATI — perlu observasi ulang di Chrome Jo: putar ketiga video, uji apakah rotation berputar saat scroll/hover, catat autoplay, isi, dan kontrolnya |
| 10 | Loader/preloader | load | Tidak diketahui apakah ada loader saat halaman dimuat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: muat ulang homepage dan amati frame pertama (hero image load pending → decoded teramati di baris 16, tetapi itu bukan bukti adanya loader) |
| 11 | Perilaku header saat scroll | scroll | Tidak diketahui apakah header fixed, menyusut, atau hilang saat scroll; isi dropdown Products juga tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll homepage dan amati header serta dropdown Products |
| 12 | Hover/scroll state sistematis | hover | Efek hover/scroll tidak tercatat sistematis | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: hover tiap komponen utama dan catat perubahannya; scroll reveal juga tidak tertangkap di observasi live Fase 2 batch 1 (23 Nov 2026) |
| 13 | umbrelOS Highlights carousel — auto-advance | auto (waktu) | Carousel highlight di "An OS that does it all": selama wait 6 detik teks highlight yang terlihat maju dari "Photos from your phone… / Your AI, your rules" ke "If a drive fails, you're covered" (Storage Manager) — minimal satu auto-step dalam ≤6 detik | ≤6 detik per step; interval persis tidak tercatat; easing tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, Fase 2 batch 1) |
| 14 | umbrelOS Highlights carousel — Next | klik "Next" | Gambar highlight cross-fade/slide ke gambar baru (sunlit tiles dengan bayangan tanaman); indikator progres berubah: dot ke-2 dari 10 menjadi elongated active dot | selesai di screenshot sesudah klik (<~1 detik); durasi/easing persis tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, Fase 2 batch 1) |
| 15 | Customs-duties bottom sheet | load (tertunda) | Bottom sheet "All customs duties & taxes prepaid…" tidak ada saat load, ada setelah wait/scroll ~6 detik; klik "Got it" menghilangkannya sepenuhnya di screenshot sesudah klik | waktu muncul persis tidak tercatat; penutupan selesai di screenshot sesudah klik (<~1 detik); slide masuk tidak tertangkap; easing tidak tercatat | Terverifikasi — kemunculan + penutupan (observasi live 23 Nov 2026, Fase 2 batch 1); entry slide BELUM TERAMATI |
| 16 | Hero image load | load | Hero image "pending" (blank) saat load, lalu decoded | tidak tercatat | Terverifikasi — load saja (observasi live 23 Nov 2026, Fase 2 batch 1); scroll reveal tidak tertangkap |

- Efek hover/scroll, state kosong/loading/error/aktif/nonaktif: TIDAK tercatat di kedua sumber.
- Filter/sort/search, pagination, "load more", infinite scroll: tidak ada yang tercatat.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian yang tercatat di kedua sumber. Satu-satunya alur: navigasi — klik tautan nav/menu/footer → halaman terkait; klik kartu produk → halaman produk terkait (perilaku klik persis tidak teramati).
- Pembelian: harga "From" mengarah ke pembelian (alurnya tidak teramati); tidak ada transaksi yang dilakukan atau diamati saat observasi. Jangan membangun checkout/keranjang — tidak ada di catatan.
- Tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (text fetch Tole + browser Fase 0). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop.
- Klaim situs sendiri ("Access umbrelOS from any web browser on your phone, tablet, or computer") TIDAK diuji — jangan jadikan bukti perilaku responsif.
- Replika memakai fallback responsif dasar (kolom menumpuk di layar sempit) — ini ASUMSI, bukan hasil observasi; dicatat sebagai perbedaan di laporan verifikasi.

## 11. YANG TIDAK ADA
- Tidak ada tombol CTA yang tercatat di hero homepage (kedua sumber) — jangan tambah tombol.
- Tidak ada form, kolom pencarian, keranjang, atau checkout yang tercatat di halaman yang diamati.
- ADA bottom sheet popup: "All customs duties & taxes prepaid…" muncul tertunda (~6 detik setelah load) dan ditutup dengan "Got it" (terverifikasi observasi live 23 Nov 2026, §8A baris 15). TIDAK ADA banner cookie atau modal lain yang teramati.
- Tidak ada newsletter signup yang teramati.
- Tidak ada pengalih bahasa; tidak ada toggle terang/gelap se-situs (tema berbeda PER HALAMAN, bukan toggle).
- Tidak ada testimonial ber-atribusi (nama/tanggal/platform) yang tercatat — hanya heading social proof.
- Tidak ada harga pada kartu Vespera Press Pro selain label "From" (tanpa angka) — jangan tambah angka.
- Tidak ada tabel perbandingan (Home vs Pro vs DIY) di homepage — rekomendasi audit format lama Tole untuk MENAMBAH tabel perbandingan adalah rekomendasi perbaikan, BUKAN situs asli; jangan ditambahkan.
- Perbaikan audit format lama Tole yang SENGAJA tidak diterapkan (aturan Moy melarang menambah/mengubah): menampilkan harga awal di kartu (di luar yang tercatat di Fase 0), me-render kategori picker / tiga path / nama press sebagai HTML, menambah alt text, menambah tabel perbandingan, dan animasi (fade-in, gradien bergerak, hover lift, smooth scrolling) dari generation prompt-nya. Replika mengikuti situs live + Fase 0, bukan rekomendasi audit.
- Halaman Pro, App Store, Compare, Docs, Support tidak dibangun pada pass ini (isi tidak tercatat).

## 12. YANG BELUM PASTI
- KONFLIK TEMA: catatan Tole (dari text fetch + filter style "dark" Godly) menyebut tema gelap di seluruh situs ("Dark theme throughout", "one dark canvas"). Fase 0 (browser live) mengamati homepage TERANG, halaman Vespera Press Home dan umbrelOS GELAP, tanpa toggle tema eksplisit. Build mengikuti Fase 0 (observasi live langsung, paling baru). Perlu cek ulang live untuk memastikan tema tiap halaman (termasuk Pricing, Pro, App Store, Compare, Docs, Support).
- KONFLIK SUBHEAD HERO: Tole (text fetch): "…runs your AI and your Bitcoin node, all from your living room instead of a data center." Fase 0 (browser live): "…runs your AI and your Bitcoin — all on a beautiful little device in your home." Build mengikuti Fase 0. Kemungkinan copy hero berubah antara fetch Tole dan Fase 0, atau fetch menangkap varian lain; perlu cek ulang live.
- KONFLIK HARGA Vespera Press HOME: Tole (text fetch): kartu hanya menunjukkan "From" tanpa angka. Fase 0 (browser live): "dari $349; $379 untuk 2 TB". Build mengikuti Fase 0. Harga third-party yang dicatat Tole (Home $599 1TB–$949 4TB; Pro $699–$1,899; beberapa sumber Eropa Pro €599 / Home €479) TIDAK dipakai di build — itu laporan pihak ketiga, bukan fakta live-site. Wording label persis untuk varian 2 TB ("$379") tidak tercatat verbatim (Fase 0 mencatatnya dalam bahasa Indonesia: "$379 untuk 2 TB").
- KONFLIK TESTIMONIAL: Fase 0: "Tidak ada teks testimonial di homepage." Tole: ada section social proof "Loved by the people who run one." / "Real posts from people who moved their digital life home." — tapi tanpa satu pun isi postingan yang tertangkap. Kemungkinan section ada tapi postingannya tidak ter-render dalam fetch, atau Fase 0 tidak menggulir sampai ke section itu. Build menampilkan heading + penanda (tanpa postingan karangan).
- Baris penutup hero "You've been renting your digital life. Time to own it." — hanya ada di catatan Tole; TIDAK muncul di ringkasan Fase 0. Posisi/urutan persisnya di hero (setelah subhead?) mengikuti catatan Tole; perlu verifikasi live.
- Urutan section homepage (section 6) berasal dari text fetch Tole, bukan dari pengamatan visual berurutan di browser — urutan relatif (mis. press strip vs OS deep-dive vs app picker) belum terverifikasi visual.
- Format capability strip (kolom/baris/ikon) dan format kartu produk (posisi harga, posisi foto) TIDAK tercatat.
- Logo Vespera Press (bentuk/teks/posisi persis), perilaku header saat scroll, isi dropdown "Products" (apakah ada dropdown), dan lokasi persis video (rotation preview, Keynote 10:53, umbrelOS 1.0) TIDAK tercatat.
- Kategori app picker, daftar aplikasi per kategori, dan opsi ketiga jalur "Choose your path" TIDAK tertangkap — JANGAN dikarang.
- Nama/logo publikasi "As seen on" TIDAK tertangkap.
- Isi lanjutan halaman Vespera Press Home dan umbrelOS (di luar hero), isi halaman Pricing, dan isi halaman Pro / App Store / Compare / Docs / Support TIDAK tercatat — Pricing dibangun sebagai kerangka; sisanya tidak dibangun.
- Judul halaman (title tag), baris copyright footer, URL persis tautan footer (Forum, Discord, Reddit, X, Telegram, GitHub, Careers, Affiliates, Legal, Partner, Bitcoin, Vespera Press Cloud) TIDAK tercatat.
- Fitur umbrelOS 2.0 dari laporan pihak ketiga (Sep–Nov 2026) — backup foto otomatis via iPhone app, desktop OS (Ubuntu, Windows 11, Android) di tab browser, cloud import (Google Drive, Dropbox, OneDrive, iCloud), multi-user, integrasi MCP (Claude, OpenClaw), FailSafe drive mirroring, dukungan GPU (NVIDIA, AMD, Intel) — adalah THIRD-PARTY REPORTED, bukan hasil observasi live-site; TIDAK dipakai di build.
- umbrelOS gratis untuk pemakaian personal di hardware sendiri — laporan pihak ketiga (catatan Tole), bukan fakta live-site yang terverifikasi; TIDAK dipakai di build.
- Semua nilai hex di section 3 adalah PERKIRAAN VISUAL dari deskripsi, bukan dari stylesheet — jangan klaim sebagai nilai terverifikasi. Nama font tidak dipublikasikan — jangan karang.
- Loader/preloader: tidak disebutkan di kedua sumber — tidak terverifikasi apakah ada; jangan asumsikan.
- Layout tablet/mobile: belum terverifikasi.
- Foto/gambar berhak cipta: product photography, screenshot App Store, dan logo press tidak bisa disalin mentah — replika memakai stand-in bentuk perangkat + mockup UI dari teks terekam, dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Konten video (rotation preview, Keynote 10:53, umbrelOS 1.0): tidak terputar saat Fase 0 — isi video tidak diketahui; replika hanya penanda.
- Halaman di balik login/paywall: tidak ada yang teramati.
- Konten dinamis: harga yang ditampilkan adalah snapshot observasi 22 Nov 2026.
- KONFLIK FASE 2 (23 Nov 2026, observasi live batch 1) — APP PICKER: klaim lama (generation prompt Tole) bahwa app picker "ganti grid aplikasi dengan fade cepat" BERTENTANGAN dengan observasi live: tab switch App Store terjadi instan di screenshot sesudah klik, tanpa fade yang tertangkap; 7 tab teridentifikasi (All apps, Photos, Local AI, Bitcoin, Media, Files, Self-hosting). §8A baris 6 diperbarui mengikuti observasi live.
- KONFLIK FASE 2 (23 Nov 2026) — POPUP/MODAL: §11 menyatakan "tidak ada popup, modal, atau banner cookie yang teramati selama kunjungan" (Fase 0). Observasi live Fase 2 menemukan bottom sheet "All customs duties & taxes prepaid…" yang muncul tertunda (~6 detik) dan ditutup dengan "Got it" (§8A baris 15). Pernyataan §11 itu SUDAH diperbaiki pada pass ini (23 Nov 2026); build belum memiliki bottom sheet ini.
- KONFLIK/PENYEMPURNAAN FASE 2 (23 Nov 2026) — VIDEO ROTASI: Fase 0 mencatat video rotation "tidak terputar"; Fase 2 memperkuatnya — frame pixel-identical selama 5 detik, tidak ada rotasi terlihat; mungkin scroll-driven, TIDAK terkonfirmasi — perlu observasi ulang di Chrome Jo (DevTools + scroll/hover). §8A baris 9 diperbarui.
- CATATAN FASE 2 (23 Nov 2026) — SCROLL REVEAL: observasi live batch 1 juga tidak menangkap fade/slide saat scroll (section muncul sudah utuh); klaim lama "fade-in lembut saat scroll" (§8A baris 1) tetap TIDAK terverifikasi. Pernyataan §8 bahwa "TIDAK ada animasi yang teramati/dicatat" SUDAH diperbaiki pada pass ini — 5 gerakan terverifikasi di §8A baris 6, 13–16.
