# SPESIFIKASI REPLIKA — Northbound 73
# URL: https://northbound73.example
# JENIS SITUS: Company profile / landing page (multi-page, grup motorsport/otomotif Prancis, 50 tahun)
# Tanggal observasi: 22 Nov 2026 (research 15:08–15:18 WIB; Fase 0 19:31–19:34 WIB, desktop)
# Catatan: hex yang dipublikasikan Land-book adalah VERBATIM dari halaman Land-book;
# semua hex lain adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: ~/workspace/design-prompts/landbook-research-2026-11-22.md (bagian "## 5. Northbound 73"
# + baris AT-A-GLANCE 5) dan ~/workspace/replika-website/landbook-fase-0-batch1-2026-11-22.md
# (bagian "## 05. Northbound 73"). HANYA dari kedua sumber itu — tidak ada fakta lain yang ditambahkan.

---

## 1. IDENTITAS
- Nama situs: Northbound 73
- URL: https://northbound73.example
- JENIS SITUS: Company profile / landing page — grup motorsport/otomotif Prancis, 50 tahun.
  Bukan toko, bukan blog, bukan portofolio, bukan SaaS. Layanan B2B (tanpa pricing).
- Land-book: Landing, 7 sections, verified Nov 19, styles Background Video / Big Footer /
  Parallax, industries Automotive / Sport / Event, Sans Serif, Service.
  URL Land-book: https://northbound73.example
- Bahasa default: Prancis, dengan toggle FR/EN di header. TEKS DISALIN VERBATIM DALAM
  BAHASA ASLINYA — jangan diterjemahkan.
- Tanggal observasi: 22 Nov 2026

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page). Tidak ada login, paywall, atau langganan.
- Halaman utama (ditiru dulu): Homepage — https://northbound73.example
- Halaman lain yang tercatat (dari header/footer homepage):
  - Constructeur — https://northbound73.example (terverifikasi dari tautan header)
  - Agence — path persis TIDAK terverifikasi di pass Fase 0 ini
  - Newsroom — https://northbound73.example (terverifikasi dari tautan header)
  - Carrières — path persis TIDAK terverifikasi di pass Fase 0 ini
  - Contact — path persis TIDAK terverifikasi di pass Fase 0 ini
  - Histoire — https://northbound73.example (terverifikasi dari tautan footer, di bawah grup Groupe)
  - Le groupe Northbound 73, Nos engagements, Fonds de dotation — path persis TIDAK terverifikasi
    (nama tercatat dari grup footer "Groupe")
  - Legal: CGU, Charte données personnelles, Politique cookies, Recueil des signalements —
    path persis TIDAK terverifikasi
- Hierarki: homepage halaman primer; Constructeur, Agence, Newsroom, Carrières, Contact,
  dan Histoire halaman sekunder. Urutan replikasi: homepage, lalu Constructeur, Histoire,
  Newsroom (sesuai penugasan).
- Header (dari Fase 0): Groupe (dropdown — isinya TIDAK terekspos/tercatat di pass Fase 0),
  Constructeur, Agence, Newsroom, Carrières, Contact; pencarian.
- Footer (dari Fase 0): Groupe — Le groupe Northbound 73, Histoire, Nos engagements, Fonds de
  dotation; plus Constructeur, Agence, Carrières, Newsroom, Contact; legal — CGU, Charte
  données personnelles, Politique cookies, Recueil des signalements.
- Sifat konten: SEBAGIAN BESAR STATIS (teks marketing tetap). Bagian dinamis: feed berita
  (item bertanggal, mis. 12 Nov 2026). Satu item berita menaut ke seri YouTube ("Northbound 73 Inside").
  Ada video (video latar hero). Tidak ada audio, peta, 3D, atau embed lain yang tercatat.
  Bahasa: Prancis default, toggle FR/EN di header. Tanpa toggle gelap/terang; tema biru gelap.

## 3. PALET WARNA
- Palet yang DIPUBLIKASIKAN Land-book (verbatim, dari halaman detail Land-book):
  #EEF0F2, #141C1F, #252E31, #959A9F, #767A7E, #143839, #092130, #142D3B, #0F3C46, #43261C
  (abu terang, near-black, dark teal/navy, cokelat).
- Perkiraan visual (TANDAI sebagai perkiraan, bukan nilai stylesheet):
  - Latar hero sebelum video tampil: navy gelap solid ~#092130 (perkiraan — sesuai #092130
    yang dipublikasikan Land-book)
  - Latar gelap section: navy/teal gelap ~#092130–#142D3B (perkiraan)
  - Latar terang: abu terang ~#EEF0F2 (perkiraan — sesuai #EEF0F2 yang dipublikasikan Land-book)
  - Teks utama di atas gelap: putih ~#FFFFFF
  - Teks sekunder: abu ~#959A9F (perkiraan — sesuai #959A9F yang dipublikasikan Land-book)
  - Aksen oranye (tombol pill "CONTACT", ujung logo bintang): oranye ~#F26A1B (PERKIRAAN
    VISUAL — tidak ada hex oranye yang dipublikasikan Land-book; jangan klaim sebagai
    nilai stylesheet)
  - Kartu cookie: putih ~#FFFFFF

## 4. TIPOGRAFI
- Sans-serif (klasifikasi Land-book: Sans Serif). Tidak ada nama font yang dipublikasikan —
  jangan karang nama font; pakai grotesque/sans yang mirip.
- Headline hero: sans putih BESAR, tight-tracked (tracking rapat), berat TIDAK TERCATAT
  secara pasti — tampil tebal/besar; tulis "bold (teramati)" bukan "extra-bold/heavy".
- Label: gaya monospace, berformat bracket — contoh: [LE GROUPE], [PILIERS], [0C], [0H]
  (lihat §7). Berat label TIDAK TERCATAT — jangan ditebak.
- Teks isi dan statistik: sans; berat dan ukuran relatif TIDAK TERCATAT detailnya di
  sumber observasi — jangan dikarang; pakai ukuran/berat yang wajar mengikuti hierarki
  yang teramati (headline besar, label kecil, isi regular).
- Radius sudut: TIDAK TERCATAT secara umum. Satu pengecualian yang teramati: kartu cookie
  putih dengan sudut kanan-atas MIRING/CHAMFERED (bukan membulat).
- Bayangan: TIDAK TERCATAT.
- Garis pemisah: nav transparan dengan outline tipis (teramati di header).

## 5. LAYOUT UMUM
- Hero FULL-BLEED: video latar memenuhi lebar viewport, headline kiri-atas, nav transparan
  di atasnya, ticker di bawah.
- Header: satu baris, transparan di atas hero, dengan outline tipis; tombol pill orange
  "CONTACT" di kanan-atas.
- Section di bawah hero: urutan sesuai §6. Lebar maksimum, padding sisi, dan jarak
  antar-section TIDAK TERCATAT angka pastinya di sumber observasi — jangan dikarang;
  pakai layout yang wajar mengikuti pola yang teramati (full-bleed hero, konten section
  dengan margin sisi).
- Footer BESAR dengan wordmark Northbound 73 raksasa.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah, sesuai research + Fase 0):
1. Header (fixed/transparan di atas hero) — logo bintang, nav, pencarian, FR/EN, tombol CONTACT
2. Hero — video latar full-bleed (mobil balap dibangun di workshop) + headline
   "Nous concevons la performance." + ticker bawah + tombol pause video
3. Intro — label [LE GROUPE] (teks isi intro TIDAK TERCATAT — lihat §12)
4. "Deux piliers" — label [PILIERS] — dua kartu gambar besar: Constructeur dan Agence
5. Stats — sebaris: +50 ans, +450 collaborateurs, +300 événements par an,
   +20 plateformes e-commerce, +500 courses gagnées, 05 sites
6. Carousel logo partner — 26 merek mobil
7. Carousel berita — 6 kartu dengan tag tanggal [GROUPE] / [EVENTS] / [MOTORSPORT]
8. Footer — wordmark Northbound 73 raksasa, tautan aktivitas, pemilih FR/EN, "Site by Pam", © 2026
9. Kartu cookie — putih, sudut kanan-atas miring/chamfered (teks kartu TIDAK TERCATAT)
Halaman Constructeur / Histoire / Newsroom: isi halaman TIDAK TERCATAT di sumber observasi
(selain nama dan URL-nya). Jangan dikarang — lihat §12 dan laporan verifikasi.

## 7. PER SECTION
### 7.1 Header
- Kiri: logo bintang (star) dengan UJUNG ORANGE, diikuti wordmark Northbound 73.
  (Bentuk persis logo bintang dan susunan wordmark TIDAK TERCATAT detailnya.)
- Menu, berurutan: "Groupe" (dropdown — isi dropdown TIDAK TERCATAT), "Constructeur",
  "Agence", "Newsroom", "Carrières", "Contact".
- Href terverifikasi: Constructeur → /constructeur; Newsroom → /actualites.
  Href Agence, Carrières, Contact, dan item dropdown Groupe TIDAK terverifikasi satu per satu.
- Kanan-atas: tombol pill orange "CONTACT" (teks persis: "CONTACT", kapital semua).
- Elemen lain: pencarian (ikon/kolom pencarian — bentuk persis TIDAK TERCATAT);
  toggle bahasa FR/EN di header.
- Nav transparan dengan outline tipis. Perilaku header saat scroll TIDAK TERCATAT.

### 7.2 Hero
- Video latar FULL-BLEED: mobil balap dibangun di workshop (race car being built in
  workshop). Video adalah elemen latar, bukan pemutar dengan kontrol penuh.
- Headline, verbatim, kiri-atas: "Nous concevons la performance."
  (sans putih besar, tight-tracked).
- Ticker di bawah hero, verbatim: "[NEWS] [16/09/26] Northbound 73 LANCE « BUILD TO WIN »"
  (termasuk tanda kurung siku dan guillemet « » persis seperti tertulis).
- Tombol pause untuk video — ada di hero (posisi persis TIDAK TERCATAT; tercatat
  "plus pause button for video" di samping ticker).
- TIDAK ADA tombol CTA lain yang tercatat di hero selain tombol pill "CONTACT" di header.
- Catatan rendering (teramati): video hero butuh ~15 detik untuk tampil — awalnya
  bidang navy gelap solid. Di Fase 0, hero tampil sebagai bidang biru gelap
  (video belum tampil di sesi browser itu).

### 7.3 Intro — label [LE GROUPE]
- Label monospace bergaya bracket, verbatim: "[LE GROUPE]".
- Teks isi section intro TIDAK TERCATAT di sumber observasi — JANGAN dikarang.
  (Lihat §12.)

### 7.4 "Deux piliers" — label [PILIERS]
- Judul section, verbatim: "Deux piliers".
- Label monospace bergaya bracket, verbatim: "[PILIERS]".
- Dua kartu gambar BESAR, berdampingan:
  - Kartu 1: "Constructeur" — manufaktur mobil balap (racing-car manufacturing).
  - Kartu 2: "Agence" — acara/komunikasi (events/communication).
  (Deskripsi "racing-car manufacturing" dan "events/communication" adalah ringkasan
  research dalam bahasa Inggris, BUKAN teks situs — jangan disajikan sebagai teks situs
  verbatim. Teks isi kartu TIDAK TERCATAT verbatim — lihat §12.)
- Catatan rendering (teramati): gambar kartu pilar loading LAZY — area putih kosong
  tampil saat scroll, sebelum gambar muncul.

### 7.5 Stats (sebaris)
- Enam statistik, verbatim, dalam satu baris:
  - "+50 ans"
  - "+450 collaborateurs"
  - "+300 événements par an"
  - "+20 plateformes e-commerce"
  - "+500 courses gagnées"
  - "05 sites"
- Label/penomoran section untuk stats TIDAK TERCATAT. (Label bracket [0C] dan [0H]
  teramati di situs, tetapi section mana yang memakainya TIDAK TERCATAT — lihat §12.)
- Apakah angka menghitung naik (count-up) saat scroll atau statis — TIDAK TERCATAT.

### 7.6 Carousel logo partner
- Carousel logo 26 merek mobil. Merek yang TERCATAT namanya (8 dari 26):
  Acura, Alfa Romeo, Alpine, Audi, Bugatti, Citroën, DS, Ferrari.
  (Research menulis "Acura, Alfa Romeo, Alpine, Audi, Bugatti, Citroën, DS, Ferrari…"
  — 18 merek sisanya TIDAK TERCATAT namanya; JANGAN dikarang.)
- Model interaksi: carousel (dengan kontrol Previous/Next — pola umum carousel di
  Land-book batch ini; bentuk kontrol persis untuk carousel ini TIDAK TERCATAT).

### 7.7 Carousel berita
- Carousel 6 kartu berita.
- Tag tanggal pada kartu: "[GROUPE]" / "[EVENTS]" / "[MOTORSPORT]" (format bracket,
  kapital semua). Pembagian tag per kartu TIDAK TERCATAT.
- Judul, tanggal, dan isi tiap kartu TIDAK TERCATAT verbatim, KECUALI:
  - satu item berita bertanggal 12 Nov 2026 (tanggal contoh dari feed berita — kartu
    mana yang bertanggal itu TIDAK TERCATAT);
  - satu item berita menaut ke seri YouTube "Northbound 73 Inside" (judul item itu TIDAK TERCATAT).
- JANGAN karang judul/tanggal kartu berita.

### 7.8 Footer
- Wordmark Northbound 73 RAKSASA (big footer).
- Tautan aktivitas (activity links) — daftar persisnya TIDAK TERCATAT selain grup
  yang dicatat Fase 0 di §2 (Groupe, Constructeur, Agence, Carrières, Newsroom, Contact).
- Grup footer "Groupe", verbatim: "Le groupe Northbound 73", "Histoire", "Nos engagements",
  "Fonds de dotation".
- Legal, verbatim: "CGU", "Charte données personnelles", "Politique cookies",
  "Recueil des signalements".
- Pemilih bahasa FR/EN di footer.
- Kredit, verbatim: "Site by Pam".
- Copyright, verbatim: "© 2026".
- Alamat, email, telepon, dan tautan sosial media di footer TIDAK TERCATAT.

### 7.9 Kartu cookie
- Kartu putih dengan sudut kanan-atas MIRING/CHAMFERED (slanted/chamfered top-right corner).
- Teks kartu, tombol, dan posisinya TIDAK TERCATAT — JANGAN dikarang.

### 7.10 Halaman Constructeur (/constructeur)
- Nama halaman: "Constructeur". URL terverifikasi: /constructeur.
- Isi halaman TIDAK TERCATAT di sumber observasi — JANGAN dikarang. (Lihat §12.)

### 7.11 Halaman Histoire (/histoire)
- Nama halaman: "Histoire". URL terverifikasi: /histoire (dari footer).
- Isi halaman TIDAK TERCATAT di sumber observasi — JANGAN dikarang. (Lihat §12.)

### 7.12 Halaman Newsroom (/actualites)
- Nama halaman: "Newsroom". URL terverifikasi: /actualites.
- Isi halaman TIDAK TERCATAT di sumber observasi selain feed berita homepage (§7.7) —
  JANGAN dikarang. (Lihat §12.)

## 8. KOMPONEN & INTERAKSI
- Video latar hero: video (bukan gambar diam); ada tombol PAUSE untuk video. Perilaku
  play/pause persisnya TIDAK TERCATAT selain adanya tombol pause.
- Ticker bawah hero: "[NEWS] [16/09/26] Northbound 73 LANCE « BUILD TO WIN »" — ticker
  (teks berjalan/menampilkan item berita). Apakah ticker bergerak otomatis atau statis
  TIDAK TERCATAT.
- Carousel logo partner (26 merek): carousel — model klik/geser persisnya TIDAK TERCATAT;
  pola umum di batch ini: kontrol Previous/Next.
- Carousel berita (6 kartu): carousel — kontrol persisnya TIDAK TERCATAT.
- Dropdown "Groupe": ada dropdown; isinya TIDAK TERCATAT.
- Toggle bahasa FR/EN: ada di header dan footer; konten bahasa Inggris (EN) TIDAK TERCATAT
  — jangan menerjemahkan teks Prancis ke Inggris.
- Pencarian: ada di header; perilaku dan hasilnya TIDAK TERCATAT.
- Gambar kartu pilar: loading LAZY (area putih kosong saat scroll sebelum gambar muncul).
- Video hero: butuh ~15 detik untuk tampil (awalnya navy gelap solid).
- Label bracket monospace: [LE GROUPE], [PILIERS], [0C], [0H] — teramati di seluruh situs.
  Penempatan [0C] dan [0H] pada section tertentu TIDAK TERCATAT.
- State komponen: loading state teramati (video hero ~15 detik; gambar pilar lazy).
  Empty/no-data state, error state, disabled state, hover state: TIDAK TERCATAT.
  Filter/sort: TIDAK TERCATAT. Pagination/load more/infinite scroll: TIDAK TERCATAT.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 12 gerakan. Belum teramati: 8 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Video latar hero autoplay (muted) | auto | Video latar autoplay (muted) dengan frame berbeda selama ~1 menit: close-up mesin/kemudi → pengemudi dan penumpang di mobil → mobil balap di tikungan trek → layar desain CAD; hero hitam selama ~5 detik pertama, citra video baru muncul setelah banner cookie ditutup | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026) |
| 2 | Tombol "Lecture / pause" video hero | klik | Klik mengganti frame video ke layar CAD lalu frame tetap pixel-identik selama tunggu 3 detik — pause berfungsi; tombol awalnya tertutup banner cookie | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026) |
| 3 | Ticker berita bawah hero | auto | Ticker "[NEWS] [16/09/26] Northbound 73 LANCE « BUILD TO WIN »" tampil di bawah hero; apakah bergerak otomatis atau statis tidak tercatat | tidak tercatat | Terverifikasi (sumber: riset) |
| 4 | Carousel logo partner (26 merek) | klik | Carousel menampilkan posisi "8 sur 26" hingga "15 sur 26" (Ferrari, France rugby, Fiat, Ford, Genesis, Hyundai, Jeep, Lexus); model klik/geser persisnya tidak tercatat | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026) |
| 5 | Carousel berita (6 kartu) | klik | Carousel menampilkan posisi "1 sur 6" hingga "3 sur 6"; kontrol persisnya tidak tercatat | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026) |
| 6 | Dropdown "Groupe" | klik | Dropdown ada di header; isinya tidak tercatat | tidak tercatat | Terverifikasi (sumber: riset + Fase 0) |
| 7 | Toggle bahasa FR/EN | klik | Toggle bahasa di header dan footer; konten bahasa Inggris tidak tercatat | tidak tercatat | Terverifikasi (sumber: riset + Fase 0) |
| 8 | Pencarian header | klik | Pencarian ada di header; perilaku dan hasilnya tidak tercatat | tidak tercatat | Terverifikasi (sumber: Fase 0) |
| 9 | Lazy-load gambar kartu pilar | scroll | Gambar kartu pilar memuat lazy (area putih kosong saat scroll sebelum gambar muncul) | tidak tercatat | Terverifikasi (sumber: riset) |
| 10 | Section fade/slide-in saat scroll | scroll | Section fade/slide-in saat masuk tampilan | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026) |
| 11 | Hover kartu pilar "Constructeur" | hover | Hover meng-scroll kartu ke tampilan; tidak ada zoom atau perubahan warna yang terlihat | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026) |
| 12 | Tombol cookie "Refuser" | klik | Klik "Refuser" menutup banner cookie dan halaman melompat ke section "[LE GROUPE]" | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026) |
| 13 | Count-up stats | scroll | Angka kunci ditampilkan pada nilai akhir ("+50 ans d'histoire", "+450 collaborateurs", "+300 événements par an", "+20 plateformes e-commerces opérées sous licence", "+500 courses gagnées", "05 sites"); count-up saat masuk TIDAK tertangkap — bukan dibantah, hanya tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: apakah angka stats count-up saat masuk tampilan |
| 14 | Hover state komponen lain | hover | Hover tautan, tombol, dan kartu selain kartu pilar "Constructeur" tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: hover tiap tautan, tombol, dan kartu lain |
| 15 | Perilaku header saat scroll | scroll | Perilaku header saat scroll tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: header fixed, menyusut, atau hilang saat scroll |
| 16 | Click-through carousel logo partner | klik | Klik logo partner (mis. Audi) tidak bisa diselesaikan di observasi 23 Nov (dilaporkan tertutup / referensi stale) dan tidak dicoba ulang ke navigasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: tujuan klik logo partner |
| 17 | Halaman artikel berita | klik | Halaman artikel berita (tujuan klik kartu carousel berita) tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik kartu berita dan halaman artikelnya |
| 18 | Aksi "Lire le manifeste" | klik | Aksi "Lire le manifeste" tidak bisa diselesaikan di observasi 23 Nov dan tidak dicoba ulang ke navigasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik "Lire le manifeste" dan tujuannya |
| 19 | Tujuan "DÉCOUVRIR LE GROUPE" | klik | Tujuan tombol/tautan "DÉCOUVRIR LE GROUPE" tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik "DÉCOUVRIR LE GROUPE" dan halaman tujuannya |
| 20 | Video hero butuh ~15 detik untuk tampil | auto | Klaim riset: video hero butuh ~15 detik untuk tampil (awalnya bidang navy gelap solid) | tidak tercatat | TIDAK terverifikasi di observasi live 23 Nov 2026: headline sudah terlihat pada 5 detik dan hero hitam hanya ~5 detik pertama; citra video muncul setelah banner cookie ditutup |
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian yang tercatat di situs ini.
- Satu-satunya alur yang tercatat: navigasi — klik menu → halaman terkait
  (Constructeur → /constructeur, Newsroom → /actualites, Histoire → /histoire);
  klik item berita tertentu → seri YouTube "Northbound 73 Inside" (eksternal).
- Tidak ada transaksi; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (Fase 0: browser desktop, Environment 2).
  Layout tablet dan mobile BELUM TERVERIFIKASI — jangan ditebak dari desktop.
  (Tidak ada menu hamburger yang tercatat di ukuran desktop; apakah muncul di mobile
  BELUM TERVERIFIKASI.)

## 11. YANG TIDAK ADA
- Tidak ada pricing (layanan B2B) — tidak ada harga di situs ini.
- Tidak ada toggle gelap/terang; tema biru gelap.
- Tidak ada form, keranjang, checkout, akun/login, atau paywall yang tercatat.
- Tidak ada newsletter, langganan, pagination, "load more", atau infinite scroll
  yang tercatat.
- Tidak ada popup/modal yang tercatat selain kartu cookie (§7.9).
- Tidak ada video player dengan kontrol penuh, audio, peta, atau penampil 3D yang tercatat
  (hanya video latar hero dengan tombol pause).
- Checklist Fase 0 yang tidak ada/tidak tercatat: empty/no-data state, error state,
  disabled state, filter/sort, pagination — semuanya tidak tercatat di situs ini.

## 12. YANG BELUM PASTI
- Teks isi section intro ([LE GROUPE]) — TIDAK TERCATAT; jangan dikarang.
- Teks isi kartu "Deux piliers" (Constructeur dan Agence) — TIDAK TERCATAT verbatim;
  hanya ringkasan research (manufaktur mobil balap; acara/komunikasi) yang tersedia.
- Judul, tanggal, dan isi keenam kartu berita — TIDAK TERCATAT verbatim, kecuali:
  satu item bertanggal 12 Nov 2026 (kartu mana tidak tercatat) dan satu item menaut
  ke seri YouTube "Northbound 73 Inside" (judul item tidak tercatat). Pembagian tag
  [GROUPE]/[EVENTS]/[MOTORSPORT] per kartu TIDAK TERCATAT.
- 18 dari 26 merek logo partner — namanya TIDAK TERCATAT (hanya 8 yang tercatat:
  Acura, Alfa Romeo, Alpine, Audi, Bugatti, Citroën, DS, Ferrari).
- Penempatan section untuk label bracket [0C] dan [0H] — TIDAK TERCATAT.
- Isi dropdown "Groupe" — TIDAK TERCATAT.
- Isi halaman Constructeur, Histoire, dan Newsroom — TIDAK TERCATAT (selain nama dan URL).
- Isi halaman Agence, Carrières, Contact, Le groupe Northbound 73, Nos engagements,
  Fonds de dotation, dan halaman legal (CGU, Charte données personnelles,
  Politique cookies, Recueil des signalements) — TIDAK TERCATAT.
- Path persis (href) untuk: Agence, Carrières, Contact, Le groupe Northbound 73,
  Nos engagements, Fonds de dotation, dan keempat halaman legal — TIDAK TERCATAT.
- Teks kartu cookie dan tombolnya — TIDAK TERCATAT.
- Bentuk persis pencarian header, perilaku header saat scroll, perilaku hover,
  bentuk kontrol carousel (Previous/Next), apakah ticker bergerak, apakah angka
  stats count-up — semuanya TIDAK TERCATAT.
- Konten bahasa Inggris (EN) — TIDAK TERCATAT; jangan diterjemahkan dari Prancis.
- Konflik observasi live 23 Nov 2026 (§8A baris 20): klaim riset bahwa video hero butuh
  ~15 detik untuk tampil TIDAK terverifikasi — headline sudah terlihat pada 5 detik dan
  hero hitam hanya ~5 detik pertama; citra video baru muncul setelah banner cookie
  ditutup. Tombol pause video awalnya tertutup banner cookie.
- Count-up stats: observasi 23 Nov TIDAK menangkap count-up saat masuk — ini BUKAN
  bantahan bahwa count-up tidak ada, hanya tidak tercatat (lihat §8A baris 13).
- Layout tablet/mobile — belum terverifikasi.
- Hex oranye (tombol CONTACT, ujung logo bintang) — hanya PERKIRAAN VISUAL
  (~#F26A1B); tidak ada hex oranye yang dipublikasikan Land-book.
- Nama font — tidak dipublikasikan; jangan dikarang.
- Foto/gambar berhak cipta: foto workshop/mobil balap, gambar kartu pilar, dan
  gambar kartu berita tidak bisa disalin mentah — replika memakai pengganti yang
  paling mirip (siluet/gradien) dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Konten dinamis: feed berita bertanggal adalah bagian dinamis — nilai di replika
  adalah snapshot saat observasi 22 Nov 2026, bukan live.
- Halaman di balik login/paywall: tidak ada — tidak ada halaman seperti itu di situs ini.
