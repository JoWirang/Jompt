# SPESIFIKASI REPLIKA — Studio Vesper Group (studiovespergroup.example)
# URL: https://studiovespergroup.example
# JENIS SITUS: Portofolio (situs personal Studio Vesper Group, Product Engineer)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch live site + halaman galeri
# One Page Love). Fase 0: 22 Nov 2026, 21:20–21:27 WIB (browser)
# Catatan: SEMUA nilai hex di bawah ini adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Nama typeface "Neo Sans" dan nama teknologi (Next.js, Tailwind CSS, Three.js) berasal dari
# One Page Love (THIRD-PARTY REPORTED — dipublikasikan oleh galeri, bukan oleh situs itu
# sendiri) dan ditandai di tiap tempat muncul. Tidak ada hex atau nama font lain yang ditambahkan.
# Sumber: ~/workspace/handoff-tole-98-sites/one-page-love/24-aniket/prompt.md (catatan Fase 1 Tole)
# dan ~/workspace/replika-website-tole/onepagelove-fase-0-batch-2026-11-22.md §2 (Fase 0).
# PENTING: bila catatan Tole dan Fase 0 berbeda, build mengikuti FASE 0 (observasi live
# langsung). Konflik dicatat di section 12.

---

## 1. IDENTITAS
- Nama situs: Studio Vesper Group (situs personal Studio Vesper Group)
- URL: https://studiovespergroup.example
- Entri galeri: https://studiovespergroup.example (dipublikasikan 20 Oct 2026)
- JENIS SITUS: Portofolio — situs personal seorang Product Engineer. Satu halaman.
  Bukan company profile, bukan toko, bukan blog. Isinya: intro (bio singkat), daftar
  pengalaman kerja (Experience), dan satu baris kontak.
- Judul halaman (title tag): tidak tercatat di kedua sumber — lihat section 12.
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026; Fase 0: 22 Nov 2026, 21:20–21:27 WIB.
- Sumber observasi: catatan Fase 1 Tole ditulis dari text/DOM fetch live site (bukan
  screenshot visual) ditambah deskripsi galeri One Page Love; Fase 0 dari pembukaan
  homepage di browser (scroll penuh, live).

## 2. PETA SITUS
- Arsitektur: SATU HALAMAN. Homepage tunggal: https://studiovespergroup.example
- Tanpa menu navigasi dan tanpa footer — JANGAN dibangun nav atau footer.
- Section (menurut Fase 0): Intro, Experience, dan baris kontak.
- Satu-satunya tautan adalah tautan eksternal (Resello, Bastionbank, Payrail,
  Careline Co, X) plus satu tombol: "See the personal side".
- Tanpa login/paywall. Tanpa halaman anak — TIDAK ADA halaman anak untuk dibangun.
- Sifat konten: sepenuhnya teks STATIS + foto; tidak ada video, audio, peta, 3D, atau
  embed yang teramati. Inggris saja; tidak ada pemilih bahasa. Tema terang, tanpa
  toggle gelap/terang.
- Tampilan alternatif (alternate view): menurut deskripsi galeri One Page Love, situs
  punya "playful alternate view" — kolase fotografis interaktif: gambar-gambar tersebar
  yang dihubungkan garis pink tipis di atas grid halus, tiap gambar punya suaranya
  sendiri. Tampilan ini TIDAK teramati dari text fetch Tole dan TIDAK terverifikasi
  visual di Fase 0 — klaim visual tentangnya berasal dari deskripsi galeri (third-party
  reported). Lihat section 8 dan 12.

## 3. PALET WARNA (perkiraan visual — BUKAN nilai stylesheet; tidak ada hex yang dipublikasikan)
- Latar: putih/terang — perkiraan visual #ffffff.
- Teks utama: hitam — perkiraan visual #111111.
- Teks sekunder/meta: abu gelap — perkiraan visual #666666 (perkiraan; bobot/nuansa
  persisnya tidak tercatat).
- Aksen: garis pink tipis HANYA di tampilan kolase alternatif — perkiraan visual
  #f2a0b8 (soft pink; perkiraan visual, bukan nilai terpublikasi).
- Tidak ada warna aksen lain yang teramati di tampilan default (monokrom: hitam di
  atas putih). Galeri One Page Love mencantumkan gaya warna "Colorful" dan "Monochrome"
  bersamaan — sisi "Colorful" mengacu pada tampilan kolase alternatif.
- Tidak ada gradien yang tercatat. Tidak ada bayangan yang tercatat.

## 4. TIPOGRAFI
- Typeface yang dipublikasikan One Page Love untuk situs ini: Neo Sans — THIRD-PARTY
  REPORTED (dipublikasikan oleh galeri, bukan oleh situs itu sendiri). Tidak ada nama
  font lain yang dipublikasikan.
- Karakter: plain, readable, minimal; bio dibaca seperti cerita pendek, bukan résumé.
  Judul-judul adalah judul peran ("Founder", "Senior Software Engineer",
  "Senior Frontend Engineer", "Founding Frontend Engineer").
- Berat font: TIDAK tercatat di kedua sumber — jangan diklaim. Replika memakai berat
  netral (400 isi, 600 judul) sebagai pendekatan; lihat section 12.
- Ukuran relatif: nama tampil paling besar; peran di bawahnya lebih kecil; isi bio
  dan paragraf peran ukuran isi biasa; meta (perusahaan + tanggal) lebih kecil.
  Ukuran piksel persis TIDAK tercatat — nilai di build adalah pendekatan; lihat
  section 12.
- Alignment: rata kiri (narrow single column). Tidak ada teks rata tengah yang tercatat.
- Line-height: lega, mudah dibaca — nilai persis tidak tercatat.
- Radius sudut: tidak tercatat (desain flat, minimal). Bayangan: tidak tercatat/tidak ada.
- Garis pemisah: tidak tercatat apakah ada garis antar-entri Experience.

## 5. LAYOUT UMUM
- Narrow single column, minimal, flat, grid layout (menurut One Page Love: Flat Design,
  Grid Layout, Minimal, Narrow Layout).
- Satu kolom sempit di tengah halaman, teks rata kiri, dari atas ke bawah: nama →
  peran → bio → baris prinsip → empat blok peran → baris kontak.
- Lebar maksimum kolom TIDAK tercatat — build memakai ~620px sebagai pendekatan
  ("narrow"); lihat section 12.
- Padding sisi dan jarak antar-section TIDAK tercatat — nilai di build adalah
  pendekatan; lihat section 12.
- Tanpa header, tanpa nav, tanpa footer, tanpa kolom samping.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah) — SINTESIS dari kedua sumber; urutan relatif mengikuti
Fase 0 (observasi browser live) dan urutan isi catatan Tole:
1. Tombol "See the personal side" (di dekat atas halaman — posisi persis tidak
   tercatat; lihat section 12)
2. Intro — nama "Studio Vesper Group" + peran "Product Engineer"
3. Intro — bio (paragraf "Desi boy at heart…")
4. Intro — baris prinsip ("I care about how a thing feels…")
5. Experience — Founder, Resello (2025–now)
6. Experience — Senior Software Engineer, Bastionbank (2025–now)
7. Experience — Senior Frontend Engineer, Payrail (2021–2025)
8. Experience — Founding Frontend Engineer, Careline Co (2020–2021)
9. Baris kontak — "if you like writing emails: hello@studiovespergroup.example" dan
   "Follow me on [X]"
- TIDAK ADA heading "Experience" yang terlihat sebagai teks di halaman (lihat 7.5
  dan section 12): "Experience" adalah nama section menurut Fase 0, bukan teks
  heading yang terekam di fetch Tole.

## 7. PER SECTION
### 7.1 Tombol "See the personal side"
- Label tombol (verbatim, menurut Fase 0): "See the personal side"
- Fungsi (menurut deskripsi galeri One Page Love): beralih ke tampilan alternatif
  yang playful — kolase fotografis interaktif. Perilaku tombol dan label tombol
  saat kembali ke tampilan default TIDAK tercatat — lihat section 8 dan 12.
- Posisi persis di halaman TIDAK tercatat ("di dekat atas halaman" adalah
  perkiraan dari rekomendasi audit Tole, bukan observasi) — lihat section 12.

### 7.2 Intro — nama dan peran
- Nama (verbatim, mengikuti Fase 0 — observasi live): "Studio Vesper Group"
  - KONFLIK SUMBER: catatan Tole menulis heading nama hanya "Studio Vesper Group". Fase 0
    (browser live) mencatat nama lengkap "Studio Vesper Group". Build mengikuti Fase 0.
- Peran (verbatim, menurut Fase 0): "Product Engineer"
- TIDAK ADA H1/subhead hero seperti itu — tidak ada headline marketing, tidak ada
  subhead hero. Nama dan peran ditampilkan apa adanya; JANGAN dikarang H1.
- Foto di tampilan default: TIDAK teramati — text fetch Tole tidak menemukan gambar
  di tampilan default; Fase 0 menyebut situs "teks statis + foto" tanpa merinci
  posisi/isi foto di tampilan default. Lihat section 12.

### 7.3 Intro — bio
- Paragraf bio (verbatim):
  "Desi boy at heart. My first brush with scale was growing sugarcane; then somehow I ended up building software for millions of businesses at Payrail. Turns out scale transfers. These days, I lead Bastionbank's frontend team in India, building AI-native banking systems for the world. I also build Resello on the side, where fake tickets can't be listed."
- Nama perusahaan di dalam bio (Payrail, Bastionbank, Resello) adalah
  tautan eksternal menurut Fase 0 (tautan-tautan di halaman adalah Resello,
  Bastionbank, Payrail, Careline Co, X). Apakah penyebutan di bio ini
  yang tertaut, atau nama perusahaan di area Experience, TIDAK tercatat rinci —
  build menautkan keduanya dan mencatatnya di section 12. URL tiap tautan
  TIDAK tercatat — lihat section 12.

### 7.4 Intro — baris prinsip
- Baris prinsip (verbatim):
  "I care about how a thing feels more than how it's supposed to be built. Whatever feels right to the eye is what ships."
- Penekanan (emphasis): catatan Tole mentranskripsikan klausa "Whatever feels right
  to the eye" dengan tanda italic (asterisk di markdown-nya) dan menyebut baris ini
  "one italic principle line". Fase 0 mengutip baris ini tanpa info emphasis.
  Build menampilkan klausa "Whatever feels right to the eye" dalam italic mengikuti
  transkripsi Tole; statusnya dicatat di section 12 (tidak dikonfirmasi Fase 0).

### 7.5 Experience — pola entri (berlaku untuk keempat entri)
- Pola tiap entri: judul peran sebagai heading + nama perusahaan (tautan eksternal)
  + rentang tanggal + satu paragraf isi.
- Perusahaan TIDAK menjadi heading (menurut audit Tole §9: nama perusahaan muncul
  di dalam paragraf/teks, bukan sebagai heading — rekomendasi audit untuk
  menambahkannya ke heading SENGAJA tidak diikuti).
- Penempatan persis nama perusahaan dan tanggal relatif terhadap judul peran TIDAK
  tercatat rinci — susunan di build (judul peran, lalu baris meta "Perusahaan ·
  tanggal", lalu paragraf) adalah pendekatan; lihat section 12.
- Urutan entri: reverse-chronological (terbaru dulu): Resello → Bastionbank →
  Payrail → Careline Co.

### 7.6 Experience — Founder, Resello (2025–now)
- Judul peran (verbatim): "Founder"
- Perusahaan (tautan eksternal): Resello — URL tidak tercatat.
- Rentang (verbatim, menurut Fase 0): "2025–now"
- Paragraf (verbatim):
  "Resello started after I saw how difficult it was to trust someone selling a ticket online. We're building a safer way to resell tickets. Sellers prove ownership using a ZK proof, buyers pay through the platform, and payouts are released after the event. It's live on web, iOS, and Android, with 5K+ signups, a 2K-member chat-app community, and $20K+ worth of tickets sold."
- Angka (jangan ubah): "5K+ signups", "2K-member chat-app community",
  "$20K+ worth of tickets sold".

### 7.7 Experience — Senior Software Engineer, Bastionbank (2025–now)
- Judul peran (verbatim): "Senior Software Engineer"
- Perusahaan (tautan eksternal): Bastionbank — URL tidak tercatat.
- Rentang (verbatim, menurut Fase 0): "2025–now"
- Paragraf (verbatim):
  "I lead the frontend payments team at an AI-native banking platform, building account and payment experiences for banks across global markets. My work spans shared systems, web, and mobile products."
- Catatan: nama "Bastionbank" TIDAK muncul di dalam paragraf ini (hanya di
  baris meta perusahaan menurut susunan build) — lihat section 12.

### 7.8 Experience — Senior Frontend Engineer, Payrail (2021–2025)
- Judul peran (verbatim): "Senior Frontend Engineer"
- Perusahaan (tautan eksternal): Payrail — URL tidak tercatat.
- Rentang (verbatim, menurut Fase 0): "2021–2025"
- Paragraf (verbatim):
  "Joined straight out of college as the youngest full-time engineer and stayed four years, across Capital, Payments and Platform. Built most of Capital's product surface and redesigned onboarding; signup and login conversion rose 33% and 81%. Led frontend for the Merchant Dashboard, including bringing Tapwise's offline payments into a product that had only ever been built for online. In my final role there, I was part of the Dashboard Platform team, improving CI, developer experience, and the shared foundations behind a better merchant experience."
- Angka (jangan ubah): "33%" dan "81%" (kenaikan konversi signup dan login);
  "four years".

### 7.9 Experience — Founding Frontend Engineer, Careline Co (2020–2021)
- Judul peran (verbatim): "Founding Frontend Engineer"
- Perusahaan (tautan eksternal): Careline Co — URL tidak tercatat.
- Rentang (verbatim, menurut Fase 0): "2020–2021"
- Paragraf (verbatim):
  "As the founding frontend engineer, I built the first product surfaces for a healthcare platform serving Australian hospitals: onboarding, authentication, scheduling, and claims. Working from zero meant shaping the frontend foundations as closely as the features themselves."
- Catatan: nama "Careline Co" TIDAK muncul di dalam paragraf ini (paragraf
  menyebut "a healthcare platform serving Australian hospitals"); nama perusahaan
  berasal dari Fase 0. KONFLIK PENAMAAN: catatan Tole menamai entri ini hanya
  "healthcare platform" (tanpa nama perusahaan); Fase 0 menamainya "Careline Co".
  Build mengikuti Fase 0.

### 7.10 Baris kontak
- Baris 1 (verbatim): "if you like writing emails: hello@studiovespergroup.example"
  - Alamat email "hello@studiovespergroup.example" adalah tautan email (mailto).
- Baris 2 (verbatim): "Follow me on [X]" — "X" adalah tautan eksternal ke profil X.
  URL profil X TIDAK tercatat — lihat section 12.
- Tidak ada baris kontak lain yang tercatat. Tidak ada footer, tidak ada baris
  copyright, tidak ada kredit pembuat.

## 8. KOMPONEN & INTERAKSI
- Tombol "See the personal side": satu-satunya kontrol interaktif yang terverifikasi
  (Fase 0). Fungsinya — beralih ke tampilan kolase alternatif — diketahui dari
  deskripsi galeri One Page Love, BUKAN dari observasi perilaku langsung.
- Tampilan kolase alternatif (menurut deskripsi galeri One Page Love — third-party
  reported, TIDAK terobservasi): gambar-gambar fotografis tersebar yang dihubungkan
  garis pink tipis di atas grid halus; tiap gambar punya suaranya sendiri.
  Isi foto, jumlah foto, posisi foto, perilaku garis, dan suara TIDAK teramati.
  Di replika, tampilan ini dibangun sebagai placeholder struktural saja: bingkai
  placeholder netral (tanpa foto) di atas grid halus dengan garis pink tipis, TANPA
  suara, TANPA animasi drift — dan diberi penanda bahwa isinya tidak terobservasi.
  Lihat laporan verifikasi.
- Tautan eksternal: nama perusahaan (Resello, Bastionbank, Payrail, Caring
  Company) dan "X" — semuanya tautan eksternal; URL-nya tidak tercatat.
- TIDAK ADA: accordion (semua entri Experience tampil sekaligus), carousel,
  tab, filter/sort/pencarian, pagination, "load more", infinite scroll, form,
  popup/modal, banner cookie, newsletter, pemutar video/audio.
- Animasi: TERVERIFIKASI live 23 Nov 2026 (lihat §8A): ribbon blur multicolour mengikuti kursor, photo-stack load-in, hover link kerja (Resello hitam→pink/merah), view swap personal side + drag memory ke player. (Klaim lama "tidak ada animasi" DIBANTAH — lihat §12.)
  Klaim audit Tole bahwa "sections fade in on scroll" di tampilan résumé dan
  "photos drift slightly on hover" + "pink lines draw themselves in" di tampilan
  kolase berasal dari generation prompt format lama, BUKAN dari observasi —
  TIDAK dibangun (lihat section 12 dan laporan verifikasi).

### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 6 gerakan. Belum teramati: 7 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Pengalihan tampilan résumé ↔ kolase ("See the personal side") | klik | Klik tombol "See the personal side" mengganti seluruh halaman dari résumé teks ke papan memori: tujuh foto miring tersebar ("maple park", "a place called home", "our metro", "my first apartment", "the art of doing nothing", "lakeport to dunmore", "the 3am maggi") yang terhubung garis wavy pink tipis, di sekitar drop zone tengah "drop a memory here — see what it sounds like"; klik "Back to work" memulihkan tampilan résumé | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 2 | Transisi morph antar tampilan | klik | Perpindahan résumé ↔ kolase terjadi dengan transisi halus/morph | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta; observasi live 23 Nov 2026: swap instan, tidak ada state antara yang tertangkap) |
| 3 | Section fade-in saat scroll (résumé) | scroll | Section résumé muncul dengan fade-in saat digulir | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta; tidak tertangkap di observasi live 23 Nov 2026) |
| 4 | Foto kolase drift saat hover | hover | Foto di tampilan kolase bergeser sedikit saat kursor di atasnya | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta; observasi live 23 Nov 2026: foto di-drag ke player, bukan drift saat hover) |
| 5 | Garis pink menggambar diri (kolase) | load | Garis pink tipis penghubung antar foto menggambar diri saat kolase tampil | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta; observasi live 23 Nov 2026: garis wavy pink memang ada, tapi papan muncul sudah terbentuk penuh — tidak ada animasi menggambar diri yang tertangkap) |
| 6 | Suara per foto kolase | drag + drop | Tiap foto di kolase punya suaranya sendiri; teks drop zone "see what it sounds like" menyiratkan audio saat foto di-drop ke player | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: drop sebuah foto ke player dan dengarkan apakah ada suara, suara apa, dan apakah ada kontrol mute |
| 7 | Hover state tombol "See the personal side" | hover | Tombol berubah visual saat hover | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: arahkan kursor ke tombol, catat perubahan visualnya |
| 8 | Loader/preloader | load | Loader tampil sebelum konten | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: muat ulang halaman 2× dari frame pertama, catat apakah ada loader |
| 9 | Ribbon blur mengikuti kursor | gerakan mouse | Streak ribbon lebar, wavy, blur berat, multicolour (biru/pink/oranye) di antara intro dan daftar Experience; bentuk, gelombang, dan posisinya berubah mengikuti pointer (smear horizontal tipis saat load, ribbon wavy lebih besar setelah hover Resello) | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 10 | Photo-stack load-in di atas nama | load / gerakan mouse pertama | Area di atas "Studio Vesper Group — Product Engineer" kosong di view pertama; lalu tumpukan kecil tiga foto miring plus avatar kartun muncul di atas nama | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 (kemunculan terkonfirmasi; pemicu load vs. mouse tidak terisolasi) |
| 11 | Hover tautan Experience | hover | "Resello" berubah dari hitam jadi pink/merah saat di-hover | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 12 | Drag memori ke player | drag + drop | Foto yang di-drag mengikuti pointer, lalu saat drop membesar ke tengah viewport sebagai "Memory photo player" (diuji dengan "maple park": pindah dari pojok kanan atas ke tengah, membesar, mendapat badge "1/7" dan tombol "Return this photo to the board"; teks drop zone hilang) | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 (bagian visual; audio tidak terverifikasi) |
| 13 | Return foto / "Back to work" | klik | Klik "Return this photo to the board" menutup player dan mengembalikan foto ke papan tersebar; klik "Back to work" memulihkan tampilan work/experience persis seperti sebelumnya | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |

- State komponen: empty/loading/error/hover sistematis TIDAK tercatat.
- Suara kolase: "tiap gambar punya suaranya sendiri" (deskripsi galeri). Tidak ada
  suara yang autoplay (tidak ada media yang teramati); di replika tidak ada suara
  sama sekali — lihat laporan verifikasi.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian. Satu-satunya alur: membaca
  (bio → peran) dan navigasi keluar lewat tautan eksternal; klik tombol
  "See the personal side" → tampilan kolase alternatif (isi tidak terobservasi).
- Tidak ada transaksi; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (text/DOM fetch Tole + browser Fase 0). Layout tablet
  dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout
  desktop.
- Catatan galeri: halaman galeri One Page Love menampilkan mobile hero preview
  image — menunjukkan layout mobile ADA, tapi rendering-nya tidak terverifikasi.
- Replika memakai satu kolom sempit yang secara alami menyempit di layar kecil;
  itu fallback dasar, BUKAN hasil observasi layout mobile asli.

## 11. YANG TIDAK ADA
- Tidak ada menu navigasi; tidak ada footer; tidak ada baris copyright.
- Tidak ada H1/subhead hero (tidak ada headline marketing); hanya nama
  "Studio Vesper Group" dan peran "Product Engineer".
- Tidak ada tombol CTA (selain tombol "See the personal side" yang adalah
  pengalih tampilan, bukan CTA konversi).
- Tidak ada form, kolom pencarian, keranjang, checkout, popup, modal, banner
  cookie, newsletter, atau pemutar video/audio.
- Tidak ada video, audio, peta, penampil 3D, atau embed di halaman.
- Tidak ada pengalih bahasa; tidak ada toggle gelap/terang; tidak ada testimonial
  atau quote.
- Tidak ada halaman anak.
- Catatan format lama Tole (bagian "AUDIT" §9–§10 dan "ROBUSTNESS" di generation
  prompt-nya) merekomendasikan MENAMBAH: baris kontak di footer, tombol toggle
  berlabel jelas, mute toggle untuk suara kolase, nama perusahaan di heading peran,
  dan footer baru. Itu instruksi format audit lama, BUKAN situs asli. Aturan Moy
  melarang menambah/mengubah: replika TIDAK menambahkan footer, TIDAK menambahkan
  mute toggle, TIDAK menambahkan nama perusahaan ke heading peran, dan TIDAK
  menambahkan teks/CTA lain. Baris kontak yang ada di replika berasal dari
  observasi live Fase 0, bukan dari rekomendasi audit. Penyimpangan sadar dari
  generation prompt Tole ini dicatat di laporan verifikasi.
- Catatan format lama Tole juga merekomendasikan MEMBANGUN tampilan kolase lengkap
  dengan foto, suara per gambar, animasi drift, dan garis yang menggambar diri
  sendiri. Foto dan suara itu TIDAK terobservasi — replika hanya membangun
  placeholder struktural (lihat section 8). Ini penyimpangan sadar dari generation
  prompt Tole demi aturan Moy (jangan mengarang yang tidak terobservasi).

## 12. YANG BELUM PASTI
- KONFLIK NAMA: Tole menulis heading nama "Studio Vesper Group"; Fase 0 mencatat "Studio Vesper Group
  ". Build mengikuti Fase 0 (observasi live). Perlu cek ulang live.
- KONFLIK/SELISIH PENAMAAN PERUSAHAAN KE-4: Tole menamai entri ke-4 hanya
  "healthcare platform" (tanpa nama perusahaan); Fase 0 menamainya "Careline Co".
  Build mengikuti Fase 0.
- HEADING "Experience": tidak ada heading berteks "Experience" yang terekam di
  fetch Tole — fetch itu mencakup seluruh rentang Experience (keempat blok peran)
  tanpa heading tersebut. "Experience" di sini adalah nama section menurut Fase 0,
  kemungkinan besar BUKAN teks heading yang terlihat. Build TIDAK menampilkan
  heading "Experience". Perlu verifikasi live.
- Penempatan persis nama perusahaan + tanggal relatif terhadap judul peran TIDAK
  tercatat. Susunan di build (judul peran → baris meta "Perusahaan · tanggal" →
  paragraf) adalah pendekatan. Kemungkinan aslinya: nama perusahaan adalah tautan
  di dalam/di dekat judul atau paragraf. Perlu verifikasi live.
- Posisi persis tombol "See the personal side" TIDAK tercatat. Build menaruhnya
  di atas nama, di dalam kolom. Label tombol saat kembali dari tampilan kolase
  TIDAK tercatat — build memakai label yang sama di kedua tampilan (toggle).
  Perlu verifikasi live.
- Emphasis baris prinsip: italic pada klausa "Whatever feels right to the eye"
  berasal dari transkripsi Tole (asterisk di markdown-nya); Fase 0 tidak mencatat
  emphasis. Apakah seluruh baris italic, hanya klausa itu, atau tidak ada italic
  sama sekali — BELUM PASTI. Perlu verifikasi live.
- FOTO DI TAMPILAN DEFAULT: Fase 0 menyebut situs "teks statis + foto" tanpa
  merinci; text fetch Tole tidak menemukan gambar di tampilan default. Apakah ada
  foto (mis. potret) di tampilan default, di mana posisinya, dan apa isinya —
  BELUM PASTI. Build tidak menampilkan foto di tampilan default. Foto-foto
  kolase (isi, jumlah, posisi) juga BELUM PASTI — build memakai placeholder.
- URL tautan eksternal TIDAK tercatat: Resello, Bastionbank, Payrail,
  Careline Co, dan profil X. Build memakai href "#" dengan komentar penjelas
  (kecuali mailto:hello@studiovespergroup.example yang berasal langsung dari alamat email
  yang tercatat). Perlu verifikasi live.
- Tampilan kolase alternatif: isi foto, jumlah dan posisi foto, perilaku garis
  pink, perilaku suara, label tombol kembali, dan animasi transisi — semuanya
  BELUM PASTI (hanya deskripsi galeri satu kalimat). Build hanya placeholder
  struktural. Perlu observasi visual langsung (screenshot) di live site.
- Animasi "fade in on scroll" (résumé) dan "drift on hover / garis menggambar
  diri" (kolase) dari generation prompt Tole TIDAK terobservasi — bukan fakta,
  melainkan rekomendasi/karangan format lama. Tidak dibangun.
- Loader/preloader: tidak disebutkan di kedua sumber — tidak terverifikasi apakah
  ada; jangan asumsikan.
- Judul halaman (title tag): tidak tercatat di kedua sumber. Build memakai
  "Studio Vesper Group" (nama yang tercatat) sebagai title — penanda, bukan hasil
  observasi.
- Lebar kolom maksimum, ukuran font piksel, berat font, padding, dan jarak
  antar-section TIDAK tercatat — nilai di build adalah pendekatan dari deskripsi
  "narrow, minimal, flat" (One Page Love).
- Semua nilai hex: perkiraan visual, bukan dari stylesheet. Nama font "Neo Sans":
  third-party reported (dipublikasikan One Page Love). Nama teknologi Next.js /
  Tailwind CSS / Three.js: third-party reported (dipublikasikan One Page Love).
- Layout tablet/mobile: belum terverifikasi.
- Konten dinamis: tidak ada live data yang teramati; nilai yang ditampilkan
  adalah snapshot observasi 22 Nov 2026.
- Foto/gambar berhak cipta: tidak bisa disalin mentah — replika memakai
  placeholder netral dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Teks di atas mengikuti LIVE SITE 22 Nov 2026; entri galeri One Page Love
  dipublikasikan 20 Oct 2026 dan deskripsinya dipakai hanya untuk tampilan
  kolase (yang tidak terobservasi) — bukan sebagai pengganti observasi live.
- REVISI §8A 23 Nov 2026 (observasi live batch 7, cloud, 23 Nov 2026 06:08–06:13
  WIB — laporan: inspeksi-animasi-fase2-batch7-2026-11-23.md §5):
  - Transisi morph antar tampilan (baris 2) tetap TIDAK terverifikasi — swap live
    instan, tidak ada state antara/morph yang tertangkap.
  - Fade-in section saat scroll (baris 3) tidak tertangkap di observasi batch 7 —
    tetap TIDAK terverifikasi.
  - Drift foto saat hover (baris 4) tetap TIDAK terverifikasi — foto kolase justru
    di-drag ke player, bukan drift saat hover.
  - Garis pink menggambar diri (baris 5) tetap TIDAK terverifikasi — garis wavy
    pink memang ada di papan memori, tapi papan muncul sudah terbentuk penuh.
  - Suara per foto (baris 6) status DIUBAH dari TIDAK terverifikasi menjadi BELUM
    TERAMATI — teks drop zone "see what it sounds like" menyiratkan audio, tapi
    audio tidak pernah didengarkan/diverifikasi; perlu observasi ulang dengan
    mendengarkan saat foto di-drop ke player.
  - Baru Terverifikasi: ribbon blur mengikuti kursor (baris 9); photo-stack tiga
    foto miring + avatar kartun di atas nama (baris 10, pemicu load vs. mouse
    tidak terisolasi); hover tautan Experience Resello hitam → pink/merah
    (baris 11); drag memori ke player dengan badge "1/7" (baris 12, visual saja);
    return foto / "Back to work" (baris 13).
  - KONFLIK §8: pernyataan §8 "TIDAK ada animasi yang terverifikasi di tampilan
    default" kini TERBANTAH oleh ribbon + photo-stack yang terverifikasi live —
    §8 perlu diperbarui saat perbaikan build. Build saat ini tidak punya ribbon,
    photo-stack, maupun drag-to-player (lihat laporan beda).
