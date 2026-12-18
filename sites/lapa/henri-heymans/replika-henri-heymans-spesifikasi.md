# SPESIFIKASI REPLIKA — Iris Lindholm Group (irislindholmgroup.example)
# URL: https://irislindholmgroup.example
# JENIS SITUS: Portofolio — creative developer, portfolio 2025
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch live site). Fase 0: 22 Nov 2026, 21:20–21:26 WIB (browser)
# Catatan: SEMUA nilai hex di bawah ini adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Tidak ada hex atau nama font yang dipublikasikan situs ini — catatan Tole menyatakan eksplisit
# "no hex codes or font names are published". Tidak ada nilai third-party reported untuk situs ini.
# Sumber: ~/workspace/handoff-tole-98-sites/lapa-ninja/20-henri-heymans/prompt.md (catatan Fase 1 Tole)
# dan ~/workspace/replika-website-tole/lapa-fase-0-batch2-2026-11-22.md bagian 10 (Fase 0).
# KONFLIK SUMBER: catatan Tole merekam lapisan pra-masuk (pre-entry / landing layer) lewat text/DOM
# fetch — gelap, fotografis, headline sentence-case; Fase 0 merekam tampilan visual live di browser —
# gerbang intro gelap lalu konten TERANG (latar putih, tipe hitam) dengan teks hero HURUF KAPITAL.
# Build mengikuti FASE 0 (observasi visual live, paling baru) untuk casing teks, tema terang, dan
# urutan section; konflik lengkap dicatat di section 12.

---

## 1. IDENTITAS
- Nama situs: Iris Lindholm Group
- URL: https://irislindholmgroup.example
- JENIS SITUS: Portofolio — creative developer, portfolio 2025. Satu halaman portfolio personal
  (creative web developer, co-founder studio Propagando) dengan gerbang intro "CLICK TO ENTER".
- Judul halaman (title tag): tidak tercatat di kedua sumber — lihat section 12.
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026; Fase 0: 22 Nov 2026, 21:20–21:26 WIB.
- Sumber observasi: catatan Fase 1 Tole ditulis dari text/DOM fetch live site (bukan screenshot
  visual); Fase 0 dari pembukaan homepage di browser. Catatan Tole menyatakan eksplisit bahwa
  fetch teksnya menampilkan lapisan pra-masuk ("Click to enter" gate) dan section Works dan
  Gallery yang penuh berada di balik entry itu dan TIDAK teramati pada pass Tole.

## 2. PETA SITUS
- Arsitektur: SATU HALAMAN, bukan banyak halaman. Homepage: https://irislindholmgroup.example —
  satu halaman dengan section BIO / WORKS (8) / GALLERY / CONTACT; nav berupa anchor in-page.
- Nav atas (terverifikasi di catatan Tole): "BIOGRAPHY", "WORKS", "GALLERY", "CONTACT", plus
  sosial "TWITTER", "INSTAGRAM", "LINKEDIN", dan "EMAIL". URL anchor persis tiap item nav
  TIDAK tercatat di kedua sumber — lihat section 12.
- Halaman anak: TIDAK ADA halaman anak terpisah. Tautan "See live" pada tiap item awards
  mengarah ke proyek eksternal (URL tiap proyek TIDAK tercatat — lihat section 12).
- Urutan replikasi: homepage tunggal berurutan — intro gate → hero → Bio → Works (8) →
  Gallery → Contact. Tanpa login/paywall.
- Sifat konten: konten STATIS dengan intro animasi bergaya WebGL/3D (Three.js tercantum di
  antara teknologi: JAVASCRIPT / VUE / NUXT / THREEJS / GSAP / HEADLESS CMS) dan animasi GSAP.
  Tidak ada video, audio, atau peta yang terlihat. Bahasa: Inggris saja — tidak ditemukan
  pemilih bahasa. Tema: gerbang intro GELAP, lalu konten TERANG (latar putih, tipe hitam)
  setelah masuk; tanpa toggle gelap/terang.

## 3. PALET WARNA (semua hex = PERKIRAAN VISUAL, bukan nilai stylesheet)
- Gerbang intro: gelap, near-black — perkiraan visual #0a0a0a — dengan blob fluid hitam-putih
  (animasi WebGL di situs asli; di replika diganti pendekatan CSS/canvas sederhana + penanda).
- Konten setelah masuk: latar PUTIH — perkiraan visual #ffffff; tipe HITAM — perkiraan
  visual #111111 (teks utama) / #000000 (headline).
- Tidak ada warna aksen yang teramati atau dipublikasikan. Tidak ada gradien yang tercatat
  kecuali blob intro hitam-putih.
- Foto potret: satu foto potret besar Iris Lindholm Group (headless-CMS-hosted, 2396×3594 menurut catatan Tole)
  mendominasi lapisan pra-masuk; di replika diganti stand-in SVG/gradien (lihat section 12
  dan laporan verifikasi).
- Tidak ada hex lain yang ditambahkan; tidak ada nilai third-party reported untuk situs ini.

## 4. TIPOGRAFI
- Satu keluarga sans-serif polos di seluruh situs; TIDAK ADA nama font yang dipublikasikan —
  jangan karang nama font.
- Headline display: kalimat pernyataan besar, polos, tanpa dekorasi — menurut Fase 0 tampil
  HURUF KAPITAL SEMUA: "HEY. I'M Iris Lindholm Group - A 29 YEARS OLD FRENCH CREATIVE DEVELOPER"
  (build mengikuti Fase 0; catatan Tole merekam versi sentence-case dari DOM fetch — lihat
  section 12). Berat: medium (teramati — polos, bukan extra-bold); ukuran display besar.
- Label section: huruf kapital kecil dengan spasi huruf ("MYSELF", "TECHNOLOGIES", "CONTACT",
  "RECOGNITIONS & AWARDS (15)").
- Body copy: sans-serif polos, sentence-case di catatan Tole, HURUF KAPITAL di tampilan Fase 0 —
  build mengikuti Fase 0 (lihat section 12).
- Radius sudut: tidak tercatat. Bayangan: tidak tercatat. Garis pemisah: tidak tercatat —
  jangan tambahkan elemen pemisah yang tidak teramati.

## 5. LAYOUT UMUM
- Satu halaman panjang dengan gerbang intro yang menutupi seluruh halaman saat tiba; setelah
  "CLICK TO ENTER" diklik, gerbang menyingkap konten terang.
- Setelah masuk: latar putih, tipe hitam, layout minimal satu kolom; nav di atas; hero dengan
  headline besar; lalu section Bio, Works, Gallery, Contact berurutan.
- Lebar maksimum, padding sisi, dan jarak antar-section TIDAK tercatat di kedua sumber —
  lihat section 12; replika memakai layout satu kolom yang lega tanpa mengarang angka persis.
- Karakter visual (per catatan Tole): cover-page minimalism — satu potret besar, satu kalimat
  besar, sisanya indeks yang tenang (bio, teknologi, kontak, awards).

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah) — mengikuti Fase 0 (build mengikuti Fase 0):
1. Intro gate — overlay gelap, blob fluid hitam-putih animasi, tombol "CLICK TO ENTER"
2. Header / nav — "BIOGRAPHY", "WORKS", "GALLERY", "CONTACT", "TWITTER", "INSTAGRAM",
   "LINKEDIN", "EMAIL", plus label kecil "A, CREATIVE WEB, DEVELOPMENT, SHOWCASE"
3. Hero — H1 + paragraf bio (per Fase 0, paragraf bio adalah bagian hero)
4. Bio — label "MYSELF", potret, daftar "TECHNOLOGIES", "RECOGNITIONS & AWARDS (15)"
   (penempatan awards di dalam Bio mengikuti lapisan pra-masuk catatan Tole — lihat section 12)
5. Works (8) — delapan proyek (judul TIDAK tercatat — lihat section 12)
6. Gallery — galeri (isi TIDAK tercatat — lihat section 12)
7. Contact — email + sosial + footer
8. Footer strip — marquee "CREATIVE DEVELOPMENT PORTFOLIO 2025 SHOWCASE OF Iris Lindholm Group"
   (per catatan Tole) + "Iris Lindholm Group — 2025" + "DESIGNED BY ELIAS PARROW"
- Catatan: urutan Tole (lapisan pra-masuk) adalah nav → potret + headline → MYSELF →
  TECHNOLOGIES → CONTACT → Recognitions & Awards (15) → marquee footer strip → "Click to enter".
  Urutan itu adalah urutan DOM lapisan pra-masuk, bukan urutan visual pasca-masuk; build
  mengikuti urutan Fase 0 di atas.

## 7. PER SECTION
### 7.1 Intro gate
- Overlay GELAP menutupi halaman saat tiba (per Fase 0: intro blob fluid hitam-putih animasi WebGL).
- Satu-satunya teks yang tercatat di gerbang: "CLICK TO ENTER" (tombol/aksi masuk).
- Bentuk blob dan detail animasi WebGL TIDAK tercatat rinci — di replika diganti pendekatan
  CSS/canvas sederhana + penanda, dan JANGAN diklaim sebagai WebGL asli (lihat laporan verifikasi).
- Perilaku: klik "CLICK TO ENTER" menyingkap konten (transisi masuk). Detail transisi
  (durasi, easing, arah) TIDAK tercatat — lihat section 12.

### 7.2 Header / nav
- Tautan nav (verbatim, urutan seperti tercatat di catatan Tole): "BIOGRAPHY", "WORKS",
  "GALLERY", "CONTACT", "TWITTER", "INSTAGRAM", "LINKEDIN", "EMAIL".
- Label kecil (verbatim, per catatan Tole): "A, CREATIVE WEB, DEVELOPMENT, SHOWCASE".
- Perilaku header saat scroll (fixed? menyusut? hilang?) TIDAK tercatat di kedua sumber —
  lihat section 12.
- Tidak ada: logo bergambar, kolom pencarian, ikon keranjang/akun, pengalih bahasa,
  toggle gelap/terang, tombol CTA di header.

### 7.3 Hero (setelah masuk)
- H1 (verbatim, mengikuti Fase 0 — HURUF KAPITAL): "HEY. I'M Iris Lindholm Group - A 29 YEARS OLD
  FRENCH CREATIVE DEVELOPER"
- Paragraf bio (verbatim, mengikuti Fase 0 — HURUF KAPITAL):
  "DRIVEN BY THE DESIRE TO CREATE UNIQUE AND MEMORABLE DIGITAL EXPERIENCES, I'VE BUILT A
  CAREER IN CREATIVE DEVELOPMENT—BRINGING PIXELS TO LIFE WITH STYLE AND PURPOSE. RECOGNIZED
  FOR MY SENSE OF SMOOTH ANIMATIONS AND ENGAGING INTERACTIONS, I'VE HAD THE CHANCE TO WORK
  WITH AMAZING COMPANIES WORLDWIDE. NOW, AS A CO-FOUNDER OF PROPAGANDO, OUR NEW CREATIVE WEB
  DEVELOPMENT STUDIO, I'M TAKING THINGS TO THE NEXT LEVEL. CHECK OUT MY WORK AND SEE WHERE
  THIS JOURNEY HAS TAKEN ME."
- Catatan: catatan Tole merekam kalimat yang sama dalam sentence-case ("Hey. I'm Iris Lindholm Group - a 29 years old French creative developer" dan bio sentence-case) dari DOM fetch
  lapisan pra-masuk; KONFLIK CASING dicatat di section 12; build mengikuti Fase 0.
- Tombol di hero: TIDAK ADA tombol lain yang tercatat selain aksi masuk di gerbang.
- Potret besar Iris Lindholm Group (headless-CMS-hosted, 2396×3594 menurut catatan Tole) adalah satu-satunya
  gambar yang teramati di lapisan pra-masuk; di replika diganti stand-in SVG/gradien.

### 7.4 Bio
- Label section (verbatim, per catatan Tole): "MYSELF".
- Isi bio: paragraf yang sama dengan paragraf hero di atas (per Fase 0 paragraf itu ada di
  hero; per catatan Tole paragraf itu ada di bawah label "MYSELF" pada lapisan pra-masuk).
  Untuk menghindari duplikasi teks yang dikarang, replika menempatkan paragraf lengkap SATU
  KALI di hero (mengikuti Fase 0) dan section Bio berisi label "MYSELF", potret stand-in,
  daftar TECHNOLOGIES, dan daftar awards — lihat section 12 untuk konflik penempatan ini.
- TECHNOLOGIES (verbatim, mengikuti Fase 0 — HURUF KAPITAL): "JAVASCRIPT / VUE / NUXT /
  THREEJS / GSAP / HEADLESS CMS"
  (catatan Tole merekam "Javascript / Vue / Nuxt / ThreeJS / GSAP/ headless-CMS" — konflik casing
  dan spasi "GSAP/ headless-CMS" vs "GSAP / HEADLESS CMS" dicatat di section 12; build mengikuti Fase 0.)
- Label section teknologi (verbatim, per catatan Tole): "TECHNOLOGIES".

### 7.5 Recognitions & Awards (15)
- Judul section (verbatim, mengikuti Fase 0): "RECOGNITIONS & AWARDS (15)"
  (catatan Tole: "Recognitions & Awards (15)" — konflik casing, lihat section 12.)
- Jumlah: 15 item — 1 nominasi + 7× SITE OF THE DAY + 7× DEVELOPER AWARD. Angka
  dipertahankan persis: "(15)", "7×", "7×".
- Item-item (verbatim dari catatan Tole untuk nama proyek; jenis award mengikuti casing
  Fase 0 — lihat section 12 untuk konflik casing per baris):
  1. "INDEPENDENT OF THE YEAR NOMINEE" — "IOTY 2024 PIXELLAURELS"
  2. "SITE OF THE DAY PIXELLAURELS" — "MAISONGROUP - TMOA" — "See live"
  3. "SITE OF THE DAY PIXELLAURELS" — "MAISONGROUP - THE SHOWROOM" — "See Live"
  4. "SITE OF THE DAY PIXELLAURELS" — "fair day sound" — "see live"
  5. "SITE OF THE DAY PIXELLAURELS" — "SAVANTFAIRE©" — "See Live"
  6. "SITE OF THE DAY PIXELLAURELS" — "Disguisa" — "see live"
  7. "SITE OF THE DAY PIXELLAURELS" — "MIRELA SANTORI" — "see LIVE"
  8. "SITE OF THE DAY PIXELLAURELS" — "2022 PORTFOLIO" — "SEE LIVE"
  9. "DEVELOPER AWARD PIXELLAURELS" — "MAISONGROUP - TMOA" — "See Live"
  10. "DEVELOPER AWARD PIXELLAURELS" — "MAISONGROUP - THE SHOWROOM" — "see live"
  11. "DEVELOPER AWARD PIXELLAURELS" — "FAIR DAY SOUND" — "see live"
  12. "DEVELOPER AWARD PIXELLAURELS" — "SAVANTFAIRE©" — "See Live"
  13. "DEVELOPER AWARD PIXELLAURELS" — "Disguisa" — "see live"
  14. "DEVELOPER AWARD PIXELLAURELS" — "MIRELA SANTORI" — "see live"
  15. "DEVELOPER AWARD PIXELLAURELS" — "2022 PORTFOLIO" — "see live"
- Catatan: casing "See live" / "See Live" / "see live" / "see LIVE" / "SEE LIVE" per baris
  dipertahankan persis seperti tercatat di catatan Tole (tidak dinormalisasi). URL tiap
  tautan "See live" TIDAK tercatat — lihat section 12.
- Pola tiap baris: jenis award + nama proyek + tautan "See live".

### 7.6 Works (8)
- Judul section: "WORKS" — jumlah 8 proyek (per Fase 0: "WORKS (8)").
- Judul, gambar, deskripsi, dan tautan kedelapan proyek TIDAK TERCATAT di kedua sumber:
  catatan Tole menyatakan Works berada di balik gerbang entry dan tidak teramati; Fase 0
  hanya mencatat jumlahnya (8). JANGAN dikarang — lihat section 12. Di replika, delapan
  slot ditampilkan dengan penanda (bukan judul karangan).

### 7.7 Gallery
- Judul section: "GALLERY" (per Fase 0 dan nav).
- Isi galeri (jumlah item, gambar, caption) TIDAK TERCATAT di kedua sumber — lihat
  section 12. Di replika hanya judul section + penanda; jangan dikarang isinya.

### 7.8 Contact
- Label section (verbatim, per catatan Tole): "CONTACT".
- Email + ajakan (verbatim, mengikuti Fase 0 — HURUF KAPITAL): "hello@irislindholmgroup.example —
  SAY HELLO! ✌️"
  (catatan Tole merekam "hello@irislindholmgroup.example" lowercase — konflik casing, lihat section 12.)
- Tautan sosial (verbatim, per catatan Tole): "EMAIL", "TWITTER", "INSTAGRAM", "LINKEDIN".
- Tidak ada form kontak yang tercatat; tidak ada catatan ketersediaan ("available for…").

### 7.9 Footer
- Baris footer (verbatim, per Fase 0): "Iris Lindholm Group — 2025"
- Tautan footer (verbatim, per Fase 0): "EMAIL" / "TWITTER" / "INSTAGRAM" / "LINKEDIN"
- Kredit (verbatim, per Fase 0): "DESIGNED BY ELIAS PARROW"
- Marquee footer strip (verbatim, per catatan Tole): "CREATIVE DEVELOPMENT PORTFOLIO 2025
  SHOWCASE OF Iris Lindholm Group" (muncul dua kali di DOM sebagai loop marquee).
- Baris copyright terpisah / teks hak cipta lain: TIDAK tercatat — lihat section 12.

## 8. KOMPONEN & INTERAKSI
- Intro gate: overlay gelap penuh layar dengan blob fluid hitam-putih animasi (WebGL di situs
  asli) + tombol "CLICK TO ENTER". Klik menyingkap konten. Di replika: overlay gelap dengan
  animasi blob pendekatan CSS/canvas sederhana + penanda; JANGAN diklaim sebagai WebGL asli.
  Detail animasi blob dan transisi masuk TIDAK tercatat rinci.
- Nav anchor in-page: "BIOGRAPHY", "WORKS", "GALLERY", "CONTACT" mengarah ke section di halaman
  yang sama (anchor persis tidak tercatat — lihat section 12).
- Marquee footer strip: garis "CREATIVE DEVELOPMENT PORTFOLIO 2025 SHOWCASE OF Iris Lindholm Group"
  berulang (marquee loop, per catatan Tole). Kecepatan/arahan marquee TIDAK tercatat.
- Awards list: 15 baris dengan pola award + proyek + tautan "See live"; hover state tiap baris
  TIDAK teramati (text fetch tidak bisa mengamati hover) — lihat section 12.
### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 9 gerakan. Belum teramati: 5 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---------|--------|----------|-----------------|--------|
| 1 | Blob fluid hitam-putih animasi di intro gate (WebGL) | auto | Blob hitam-putih terus morph/berputar di overlay gelap intro; bentuk berubah antar screenshot 5 detik | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset + live 23 Nov batch 34) |
| 2 | Marquee footer strip berulang | auto | Garis "CREATIVE DEVELOPMENT PORTFOLIO 2025 SHOWCASE OF Iris Lindholm Group" berulang sebagai marquee loop | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset; tidak teramati ulang 23 Nov — footer tidak diamati) |
| 3 | Reveal saat scroll/masuk viewport | scroll | Teks bio muncul saat hero di-scroll pergi; efek reveal persis tidak tercatat; tanpa scroll-jacking atau parallax yang teramati | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset + live 23 Nov batch 34) |
| 4 | Transisi masuk setelah "CLICK TO ENTER" | klik | Gate terhapus seketika dan hero langsung tampil ("HEY. I'M Iris Lindholm Group - A 29 YEARS OLD FRENCH CREATIVE DEVELOPER") | tidak tercatat | Terverifikasi (sumber: live 23 Nov batch 34) |
| 5 | Nav atas tetap pinned saat scroll | scroll | Nav atas tetap terlihat saat hero di-scroll pergi | tidak tercatat | Terverifikasi (sumber: live 23 Nov batch 34) |
| 6 | Hover "WORKS (8)" di nav | hover | Label berubah dari abu menjadi hitam saat hover | tidak tercatat | Terverifikasi (sumber: live 23 Nov batch 34) |
| 7 | Transisi putih full-screen ke halaman Works | klik | Klik "WORKS (8)" menampilkan transisi putih full-screen dengan "WORKS" di tengah, lalu navigasi ke /works ("SELECTED WORKS ’22 — ’24") | tidak tercatat | Terverifikasi (sumber: live 23 Nov batch 34; settled dalam tunggu 4 detik) |
| 8 | Hero statis setelah masuk | auto | Dua screenshot 5 detik setelah masuk identik — tidak ada gerakan kontinu di hero | tidak tercatat | Terverifikasi (sumber: live 23 Nov batch 34) |
| 9 | Layar hitam lalu gate entry muncul | load | Layar hitam dulu; gate entry muncul setelah ~5 detik; tanpa counter atau logo preloader di gate | tidak tercatat | Terverifikasi (sumber: live 23 Nov batch 34) |
| 10 | Hover state baris awards dan tautan sosial | hover | Baris awards dan tautan sosial berubah halus saat hover | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta; tidak teramati live 23 Nov) |
| 11 | Animasi / interaksi Gallery | scroll/klik | Tidak diketahui — Gallery tidak diamati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka Gallery, amati animasi masuk, hover, dan transisi item galeri |
| 12 | Contact / "START A PROJECT" | klik | Tidak diketahui — Contact / "START A PROJECT" tidak diamati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka Contact, amati animasi dan interaksi CTA |
| 13 | Animasi halaman proyek individual | klik/navigasi | Tidak diketahui — halaman proyek individual tidak diamati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka satu proyek dari /works, amati animasi masuk dan transisi |
| 14 | Hover tautan footer | hover | Tidak diketahui — footer tidak diamati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati hover tautan footer dan marquee footer live |
- Duplikasi headline di DOM: catatan Tole mencatat kalimat headline muncul dua kali di DOM
  (satu copy display besar, satu copy lebih kecil) — kemungkinan artefak render pra-masuk,
  bukan pilihan desain. Di replika H1 hanya SATU (mengikuti hasil visual Fase 0).
- State komponen: empty/no-data, loading, error, hover sistematis — TIDAK tercatat.
  Filter/sort/search, pagination, "load more", infinite scroll — tidak ada yang tercatat.
- Teks scramble/glitch: tidak ada yang tercatat di situs ini.
## 9. ALUR (jika ada)
- Satu-satunya alur: tiba di situs → gerbang intro "CLICK TO ENTER" → klik → konten
  (hero → Bio → Works → Gallery → Contact) terlihat; klik nav → scroll ke section terkait;
  klik "See live" di awards → proyek eksternal (URL tidak tercatat).
- Tidak ada form, keranjang, checkout, pencarian, atau transaksi. Tidak ada form yang
  dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (text fetch Tole + browser Fase 0). Layout tablet dan mobile
  BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop.
- Elemen paling berisiko di layar kecil (tidak terverifikasi): potret besar, headline display,
  daftar awards 15 item, dan gerbang intro.

## 11. YANG TIDAK ADA
- Tidak ada tombol CTA di hero (selain aksi masuk "CLICK TO ENTER" di gerbang).
- Tidak ada form kontak, kolom pencarian, keranjang, atau checkout.
- Tidak ada popup, modal, atau banner cookie yang teramati.
- Tidak ada newsletter signup yang teramati.
- Tidak ada video, audio, peta, atau embed yang teramati.
- Tidak ada pengalih bahasa; tidak ada toggle gelap/terang (tema berubah otomatis dari
  gerbang gelap ke konten terang setelah masuk — bukan toggle yang bisa diklik).
- Tidak ada testimonial/quote (terkonfirmasi Fase 0).
- Tidak ada halaman login/paywall.
- Catatan format lama Tole (bagian "ROBUSTNESS" dan rekomendasi di generation prompt-nya)
  merekomendasikan MENAMBAH works preview strip di landing layer, MENORMALISASI casing
  awards, dan menjadikan H1 tunggal — itu instruksi format audit lama, BUKAN situs asli.
  Aturan Moy melarang menambah/mengubah: replika TIDAK menambahkan works preview dengan
  judul karangan (Works hanya slot + penanda), TIDAK menormalisasi casing awards di luar
  konflik yang diputuskan mengikuti Fase 0 (lihat section 12), dan H1 tunggal sudah sesuai
  hasil visual Fase 0. Penyimpangan sadar dari generation prompt Tole ini dicatat di
  laporan verifikasi.

## 12. YANG BELUM PASTI
- KONFLIK CASING HERO & BIO: Fase 0 (browser live) merekam H1 dan paragraf bio HURUF KAPITAL
  SEMUA; catatan Tole (DOM fetch lapisan pra-masuk) merekam kalimat yang sama dalam
  sentence-case ("Hey. I'm Iris Lindholm Group - a 29 years old French creative developer").
  Build mengikuti Fase 0. Kemungkinan: DOM menyimpan teks sentence-case yang di-render
  uppercase lewat CSS, atau lapisan pra-masuk dan pasca-masuk memakai casing berbeda.
  Perlu cek ulang live (teks tampil vs computed style).
- KONFLIK TEMA: catatan Tole mendeskripsikan lapisan yang terlihat sebagai sistem GELAP
  fotografis (potret besar + tipe putih); Fase 0 menyatakan gerbang intro gelap lalu konten
  TERANG (latar putih, tipe hitam) setelah masuk. Build mengikuti Fase 0 (gate gelap →
  konten terang). Kemungkinan keduanya benar untuk lapisan yang berbeda (pra-masuk gelap,
  pasca-masuk terang). Perlu cek ulang live.
- KONFLIK CASING TEKNOLOGI: Fase 0 "JAVASCRIPT / VUE / NUXT / THREEJS / GSAP / HEADLESS CMS";
  Tole "Javascript / Vue / Nuxt / ThreeJS / GSAP/ headless-CMS" (perhatikan "GSAP/ headless-CMS" —
  tanpa spasi sebelum slash). Build mengikuti Fase 0.
- KONFLIK CASING KONTAK: Fase 0 "hello@irislindholmgroup.example — SAY HELLO! ✌️"; Tole
  "hello@irislindholmgroup.example" (tanpa "— SAY HELLO! ✌️"). Build mengikuti Fase 0; apakah
  "— SAY HELLO! ✌️" adalah bagian dari teks kontak atau elemen terpisah tidak tercatat.
- KONFLIK CASING AWARDS: judul section Fase 0 "RECOGNITIONS & AWARDS (15)" vs Tole
  "Recognitions & Awards (15)"; jenis award per baris di Tole bercampur ("Site of the day"
  vs "SITE OF THE DAY", "Developer award" vs "developer award") sedangkan Fase 0
  merangkum "7× SITE OF THE DAY PIXELLAURELS" dan "7× DEVELOPER AWARD PIXELLAURELS". Build memakai
  casing Fase 0 untuk jenis award dan judul section, dan mempertahankan casing Tole untuk
  nama proyek dan teks "See live" per baris. Perlu cek ulang live untuk casing tiap baris.
- KONFLIK PENEMPATAN BIO: per Fase 0 paragraf bio adalah bagian HERO; per catatan Tole
  paragraf yang sama ada di bawah label "MYSELF" pada lapisan pra-masuk. Replika
  menempatkan paragraf lengkap SATU KALI di hero (mengikuti Fase 0); section Bio berisi
  label "MYSELF", potret, TECHNOLOGIES, dan awards. Penempatan ini adalah sintesis; perlu
  cek ulang live apakah paragraf bio tampil dua kali (hero + Bio) atau sekali.
- WORKS (8): judul, gambar, deskripsi, dan tautan kedelapan proyek TIDAK tercatat di kedua
  sumber. Catatan Tole: Works berada di balik gerbang entry dan tidak teramati. Fase 0 hanya
  mencatat jumlah (8). Replika menampilkan 8 slot + penanda; JANGAN dikarang.
- GALLERY: isi (jumlah item, gambar, caption) TIDAK tercatat di kedua sumber. Replika hanya
  judul + penanda.
- URL anchor nav ("BIOGRAPHY", "WORKS", "GALLERY", "CONTACT") dan URL tiap tautan "See live"
  awards TIDAK tercatat. Di replika nav memakai anchor in-page (#biography, #works,
  #gallery, #contact) sebagai pendekatan; tautan "See live" memakai href "#" + penanda.
- Judul halaman (title tag), meta description: tidak tercatat di kedua sumber.
- Perilaku header saat scroll (fixed? menyusut? hilang?): tidak tercatat.
- Detail animasi intro (bentuk blob, durasi, transisi masuk) dan animasi GSAP (efek reveal
  persis, trigger scroll): tidak teramati rinci; replika memakai animasi masuk sederhana +
  penanda. Blob WebGL asli TIDAK direplikasi (hanya pendekatan CSS/canvas).
- Marquee footer strip: kecepatan, arah, dan posisi persis strip TIDAK tercatat; catatan
  Tole hanya mencatat teksnya muncul dua kali di DOM sebagai loop marquee.
- Hover state awards, nav, dan sosial: tidak teramati (text fetch tidak bisa mengamati hover).
- Posisi persis potret (di samping headline? di atas? ukuran?) dan label "A, CREATIVE WEB,
  DEVELOPMENT, SHOWCASE" (posisi persis di header): tidak tercatat rinci.
- Baris copyright terpisah: tidak tercatat (hanya "Iris Lindholm Group — 2025" yang teramati).
- Layout tablet/mobile: belum terverifikasi.
- Semua nilai hex: perkiraan visual, bukan nilai stylesheet. Tidak ada nama font yang
  dipublikasikan; tidak ada nilai third-party reported untuk situs ini.
- Foto potret berhak cipta (headless-CMS-hosted, 2396×3594): tidak bisa disalin mentah — replika
  memakai stand-in SVG/gradien, dicatat sebagai perbedaan di laporan verifikasi.
- Konten dinamis: tidak ada live data yang teramati; nilai yang ditampilkan adalah snapshot
  observasi 22 Nov 2026.
