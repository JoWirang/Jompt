# PROMPT FINAL — REPLIKA 1:1 SignalOps 24 (signalops24.example)
# URL: https://signalops24.example
# JENIS SITUS: SaaS / blockchain landing page ("The Data Layer")
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (live text fetch — hanya hero yang
# ter-render) | Fase 0: 22 Nov 2026, 21:20–21:30 WIB (browser)
# Catatan: semua hex adalah PERKIRAAN VISUAL — tidak ada hex atau nama font yang
# dipublikasikan di sumber mana pun.
# Spesifikasi lengkap: replika-irys-spesifikasi.md. Laporan perbedaan:
# replika-irys-laporan-beda.md. Replika hasil build: SignalOps 24/index.html,
# SignalOps 24/ecosystem.html, SignalOps 24/community.html.
# Replika ini hanya untuk belajar dan referensi desain, bukan untuk dipublikasikan
# sebagai produk lain.

---

# PERAN
Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design,
UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web
Design, Accessibility, dan Modern Web Design Trends. Tugasmu: bangun ulang website
SignalOps 24 (https://signalops24.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks,
angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah,
atau "memperbaiki" apa pun.

# ATURAN PALING PENTING (pelanggaran di bawah ini adalah kesalahan yang paling sering terjadi)
- SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil,
  jangan ubah tanda baca. "A blockchain that stores large volumes of data onchain, with
  flexible storage durations and verification built into the network." tetap begitu.
  "1,000+ TB DATA STORED" tetap begitu. "LET'S GET SOCIAL" tetap huruf kapital semua.
- JANGAN PERBAIKI TYPO/EJAAN ASLI. Tidak ada typo yang tercatat — tapi bila ada di
  observasi ulang, pertahankan apa adanya.
- JANGAN UBAH ANGKA, HARGA, TANGGAL. Counter "1,000+", "17,000,000+", "5,200,000+"
  adalah SNAPSHOT 22 Nov 2026 — jangan dibulatkan, jangan diubah, jangan dibuat "live".
  "70 DAPPS" jangan jadi "70 dApps". "© SignalOps 24 2026" jangan diubah tahunnya.
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup,
  banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau
  hiasan lain yang tidak ada di spesifikasi. KHUSUS: JANGAN membangun section dari
  generation prompt format lama Tole — tiga pilar "Programmable Data" / "IrysVM" /
  "Multi-Ledger Architecture", diagram "Submit Ledger → Publish Ledger → IrysVM",
  catatan "Hybrid PoW/PoS", use cases AI/DeFi/konsumen, kalimat explainer
  "SignalOps 24 is the first Layer-1 programmable datachain…", dan CTA ulangan "Storage,
  execution, and verification in one chain." adalah REKONSTRUKSI dari konsep produk
  terdokumentasi dan deskripsi galeri — BUKAN section situs live. Jangan membangunnya.
  Jangan "memperbaiki" kedua CTA hero yang sama-sama mengarah ke signalops24.example —
  itu keadaan situs asli, bukan bug untuk diperbaiki.
- JANGAN UBAH MODEL INTERAKSI. Direktori Ecosystem aslinya bisa difilter/dicari
  (chip kategori, kotak pencarian, toggle "Show only featured") — jangan diubah jadi
  daftar statis tanpa filter, dan jangan diubah jadi pagination/infinite scroll.
  Counter aslinya adalah data live — tampilkan sebagai nilai snapshot statis, jangan
  dibuat animasi hitung naik yang tidak terverifikasi.
- JANGAN UBAH ARSITEKTUR HALAMAN. Multi-page tetap multi-page: Home (/), Ecosystem
  (/ecosystem), Community (/connect-hub). Jangan jadikan satu halaman panjang.
- JANGAN PINDAH ELEMEN. Counter tetap di homepage, bukan di Ecosystem. "© SignalOps 24 2026"
  tetap di footer.
- JANGAN UBAH BERAT FONT. Headline aslinya bold — jangan dibuat extra-bold.
- JANGAN BEKUKAN ANIMASI TRANSIEN. Tidak ada teks scramble/glitch yang tercatat.
  Gambar hero animasi tetap bergerak (stand-in abstrak), bukan gambar statis.
- ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Gambar hero animasi berhak cipta — pakai
  stand-in abstrak yang paling mirip dan catat sebagai perbedaan di laporan verifikasi.
- JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
- Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli,
  JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

---

# SPESIFIKASI (ringkasan dari Fase 2 — teks lengkap ada di spesifikasi)

## 1. IDENTITAS
SignalOps 24 — https://signalops24.example — SaaS / blockchain landing page ("The Data Layer").
Title tag: "SignalOps 24 - The Data Layer | Storage, Execution, and Verification in One Chain".
Observasi: Fase 1 (Tole) 22 Nov 2026 (live text fetch — hanya hero ter-render) +
Fase 0 22 Nov 2026, 21:20–21:30 WIB (browser).

## 2. PETA SITUS
Multi-page. Home https://signalops24.example Ecosystem https://signalops24.example
Community https://signalops24.example Halaman lain yang tercatat ada: Learn Hub,
Blog, Docs, Whitepaper, Faucet (eksternal / URL tidak tercatat). Tidak ada
login/paywall. Konten marketing STATIS + gambar hero animasi + counter on-chain LIVE
(snapshot 22 Nov 2026 di replika). Inggris saja; komunitas China/Korea tercantum di
halaman Community. Tema gelap; tanpa toggle gelap/terang.

## 3. PALET WARNA (semua perkiraan visual — BUKAN nilai observasi)
Canvas near-black #050505; panel #0f0f14; hairline #1e1e28; teks utama #ffffff;
teks sekunder #9a9aad; aksen ungu #7c5cff dipakai hemat (eyebrow, highlight kecil,
aksen CTA). Tidak ada warna lain yang tercatat; tidak ada gradien yang tercatat.

## 4. TIPOGRAFI
Sans-serif bersih di seluruh situs (nama font TIDAK dipublikasikan — jangan karang
nama font). Eyebrow kecil huruf kapital semua; headline besar bold; kalimat pendukung
regular-weight, pendek.

## 5. LAYOUT UMUM
Dark canvas, hero minimal dan stark: eyebrow → headline → satu kalimat → dua tombol,
dengan ruang gelap yang lega. Satu kolom terpusat; tanpa dekorasi Web3 yang ramai.

## 6. URUTAN SECTION
Homepage: Loader "0%" → Header/nav → Hero → Counter on-chain → [section di bawah
counter TIDAK tercatat — penanda] → Footer (lima kolom + "© SignalOps 24 2026").
Ecosystem: Header → H1 "ECOSYSTEM" + "70 DAPPS" → Toolbar (pencarian + toggle) +
chip kategori → Direktori (entri TIDAK tercatat — penanda) → Footer.
Community: Header → H1 "LET'S GET SOCIAL" + intro → Daftar komunitas (nama/tautan
TIDAK tercatat — penanda) → Footer.

## 7. PER SECTION (teks verbatim)
### Loader (homepage)
Layar loading menampilkan "0%"; homepage awalnya macet di loader ini lalu ter-render
setelah ~10 detik. Latar/posisi/elemen lain TIDAK tercatat.

### Header / nav
Kiri: wordmark "SignalOps 24". Label tautan nav, urutan, dan CTA header TIDAK TERCATAT di
kedua sumber. Di replika, header dibangun dari inventaris halaman terverifikasi
(Ecosystem, Community, Learn Hub, Blog, Docs) — dan dicatat sebagai rekonstruksi dari
inventaris halaman, BUKAN hasil observasi label nav.

### Hero (homepage)
Eyebrow: "THE DATA LAYER". H1: "The Data Layer". Subhead: "A blockchain that stores
large volumes of data onchain, with flexible storage durations and verification built
into the network." Tombol: "START BUILDING" dan "READ THE DOCS" — keduanya ke
signalops24.example. Gambar hero animasi: ada; isi/framing TIDAK dideskripsikan (stand-in
abstrak di replika).

### Counter on-chain (homepage — SNAPSHOT 22 Nov 2026, bukan nilai live)
"1,000+ TB DATA STORED" / "17,000,000+ TRANSACTIONS" / "5,200,000+ DATA UPLOADS".

### Footer (semua halaman)
Lima kolom: CONNECT (X / Twitter, Discord); PRODUCT (Ecosystem, Community);
LEARN (Learn Hub, Blog); DEVELOPERS (Docs, Whitepaper, Faucet, Report Abuse);
COMPANY (Terms, Privacy, Security, Cookies). Baris copyright: "© SignalOps 24 2026".
URL tautan footer TIDAK tercatat (kecuali Ecosystem, Community, Docs).

### Ecosystem (/ecosystem)
H1: "ECOSYSTEM". Hitungan: "70 DAPPS". Kategori filter: Agent Layer, AI, DeFi,
Identity, Infra, NFT, RWA, Social. Kotak pencarian (placeholder "Search" generik —
teks placeholder TIDAK tercatat). Toggle: "Show only featured". Isi 70 entri dapp
(nama, deskripsi, logo, tautan) TIDAK tercatat — penanda, jangan dikarang.

### Community (/connect-hub)
H1: "LET'S GET SOCIAL". Intro: "Connect with builders, researchers, and enthusiasts
shaping the future of permanent data." Komunitas berbahasa China dan Korea tercantum;
nama, deskripsi, dan tautan TIDAK tercatat — penanda, jangan dikarang.

## 8. KOMPONEN & INTERAKSI
- Loader "0%" (macet ~10 detik di live; replika memudar saat load).
- Dual CTA hero (keduanya ke signalops24.example).
- Counter on-chain: data live (snapshot statis di replika; animasi hitung naik tidak terverifikasi).
- Filter direktori Ecosystem: chip kategori (8), kotak pencarian, toggle "Show only featured" — memilih kategori/mengetik/mengaktifkan toggle mengubah isi direktori.
- Hero visual animasi: bergerak; isi/gerakan tidak terdeskripsi (stand-in abstrak).
- State kosong/loading/error/hover sistematis TIDAK tercatat. Tidak ada accordion,
  carousel, tab, pagination, atau "load more" yang tercatat.
### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 12 gerakan. Belum teramati: 9 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---------|--------|----------|-----------------|--------|
| 1 | Loader "0%" | load | Preloader hitam dengan "0%" hijau di kanan bawah; Fase 0: macet di 0% lalu halaman ter-render setelah ~10 detik; observasi 23 Nov: hero sudah bisa dipakai dalam 5 detik pertama, durasi load persis tidak tercatat | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset + observasi live 23 Nov 2026) |
| 2 | Gambar hero animasi bergerak | auto | Gambar hero bergerak (animasi); isi, framing, dan gerakan persisnya tidak dideskripsikan di sumber mana pun | tidak tercatat | TIDAK terverifikasi di observasi (sumber: observasi live 23 Nov 2026 — hero tampak statis: teks, tombol, dan gambar hero identik di dua screenshot 5 detik; klaim Fase 0 "gambar hero animasi" bertentangan dengan pengamatan ini, lihat §12) |
| 3 | Counter on-chain menghitung naik / odometer | scroll | Counter ("1,000+ TB DATA STORED", "17,000,000+ TRANSACTIONS", "5,200,000+ DATA UPLOADS") menghitung naik atau berputar seperti odometer saat tampil; counter tidak terlihat di sesi observasi 23 Nov | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati apakah angka menghitung naik, odometer, atau tampil statis sebagai nilai akhir; counter tidak terlihat sama sekali di sesi 23 Nov |
| 4 | Fade-in eyebrow + headline hero saat load | load | Eyebrow dan headline memudar masuk saat load | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 5 | Tiga kartu pilar naik saat scroll | scroll | Kartu pilar naik ke tampilan saat scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 6 | Diagram arsitektur: dot berjalan Submit → Publish → IrysVM | scroll | Dot bergerak selangkah demi selangkah mengikuti alur saat diagram masuk viewport | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 7 | Glow tombol CTA saat hover | hover | Tombol CTA bersinar halus saat hover | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 8 | Nav tetap pinned saat scroll | scroll | Nav tetap menempel di atas saat scroll | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026) |
| 9 | Reveal section pinned "One unified system" | scroll | Section pinned: sesaat setelah scroll sebagian besar hitam dengan gambar kecil berbentuk bintang; setelah settle 4 detik gambar bintang membesar/muncul dan heading terbaca "ONE SYSTEM" / "BUILT FOR DATA" — reveal terikat scroll | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026) |
| 10 | Tab fitur 01–04 maju otomatis saat scroll | scroll | Scroll selanjutnya memajukan tab fitur 01–04 otomatis (02 "Verifiable Data" menjadi 04 "One Unified Ledger" setelah satu langkah scroll) — tab scroll-driven | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026) |
| 11 | Dropdown nav "LEARN" saat hover | hover | Hover "LEARN" membuka dropdown seketika: "LEARN HUB", "BLOG" | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026) |
| 12 | Dropdown nav "DEVELOPERS" saat hover | hover | Hover "DEVELOPERS" membuka dropdown seketika: "DOCS", "WHITEPAPER", "FAUCET", "REPORT ABUSE" | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026) |
| 13 | Klik "DEVELOPERS": teks hijau, menu tetap tertutup | click | Klik "DEVELOPERS" saja mengubah teksnya jadi hijau tapi menu tetap tertutup setelah tunggu 3 detik — menu dibuka oleh hover, bukan klik (perilaku teramati, bukan cacat) | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026) |
| 14 | Hover "START BUILDING": tanpa perubahan terlihat | hover | Hover "START BUILDING" tidak menunjukkan perubahan terlihat | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026) |
| 15 | Klik gambar interaktif "CLICK ME" → scene farm full-screen | click | Membuka scene farm full-screen (karakter, layang-layang, balon oranye) dengan 4 thumbnail scene lingkaran di kanan bawah dan tombol "X" putih; "X" menutupnya kembali ke posisi scroll yang sama | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026) |
| 16 | Klik label tab "02 Verifiable Data": tidak mengganti tab | click | Klik label tab "02 Verifiable Data" TIDAK mengganti tab setelah 3 detik (masih 01 "One Unified System") — perilaku teramati, bukan cacat | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026) |
| 17 | Klik kontrol progress tab kedua: ganti instan ke 02 | click | Klik kontrol progress kecil kedua mengganti tab seketika ke 02, dengan teks "Verifiable Data" dan animasi kanan yang berubah | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026) |
| 18 | Hero statis saat rest | auto | Dua screenshot hero 5 detik terpisah identik: teks, tombol, dan gambar hero tidak berubah; tidak ada video autoplay, marquee, counter, atau rotasi yang terlihat di hero | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026) |
| 19 | Destinasi "GET STARTED" / "START BUILDING" | click | Tujuan navigasi kedua CTA hero | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik "GET STARTED" dan "START BUILDING" dan catat destinasinya |
| 20 | Tautan footer | click | Perilaku/destinasi tautan footer | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik tautan footer dan catat destinasinya |
| 21 | Menu mobile | click | Menu navigasi di viewport mobile | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka menu mobile dan amati perilaku/destinasinya |


## 9. ALUR
Tidak ada alur form/keranjang/checkout. Alur hanya navigasi: nav/footer → halaman
terkait; CTA hero → signalops24.example; di Ecosystem: ketik/pilih kategori/aktifkan
toggle → direktori terfilter.

## 10. RESPONSIF
Diamati hanya di DESKTOP. Layout tablet/mobile BELUM TERVERIFIKASI — jangan ditebak
dari desktop. Replika memakai fallback responsif dasar (asumsi, bukan observasi).

## 11. YANG TIDAK ADA
Tidak ada testimonial/quote di homepage; tidak ada toggle gelap/terang; tidak ada
pengalih bahasa; tidak ada form, newsletter, popup, modal, banner cookie, harga,
keranjang, checkout, video, audio, peta, penampil 3D, atau login/paywall.
SENGAJA TIDAK DIBANGUN: tiga pilar, diagram arsitektur, use cases, explainer
plain-language, dan CTA ulangan dari generation prompt format lama Tole (rekonstruksi,
bukan live — lihat ATURAN PALING PENTING).

## 12. YANG BELUM PASTI
- SEMUA section homepage di bawah counter — tidak tercatat di sumber mana pun.
- Eyebrow "THE DATA LAYER" vs H1 "The Data Layer": dua elemen atau satu elemen
  dengan perbedaan pencatatan kapitalisasi — perlu cek ulang live.
- Label nav header, urutan, CTA header — tidak tercatat; header replika adalah
  rekonstruksi dari inventaris halaman.
- Loader (selain "0%" dan durasi ~10 detik), gambar hero animasi, posisi counter,
  model animasi counter, gaya visual tombol CTA — tidak tercatat rinci.
- Isi 70 entri direktori Ecosystem; nama/deskripsi/tautan komunitas Community;
  URL tautan footer (selain Ecosystem, Community, Docs); placeholder kotak pencarian.
- Semua hex dan nama font — tidak dipublikasikan; hex di atas perkiraan visual.
- Deskripsi galeri Lapa Ninja dan konsep produk terdokumentasi (programmable data,
  IrysVM, multi-ledger, hybrid PoW/PoS) adalah BUKAN copy halaman live.
- Perilaku header saat scroll, radius, bayangan, state hover/aktif — tidak tercatat.
- KONFLIK (observasi live 23 Nov 2026): menu nav dibuka oleh hover, bukan klik — klik "DEVELOPERS" hanya mengubah teksnya jadi hijau, menu tetap tertutup; hover "LEARN"/"DEVELOPERS" membuka dropdown seketika. Perilaku teramati, bukan cacat.
- KONFLIK (observasi live 23 Nov 2026): label tab fitur "02 Verifiable Data" tidak mengganti tab saat diklik (masih 01 setelah 3 detik), sementara kontrol progress kecil kedua mengganti tab seketika ke 02. Perilaku teramati, bukan cacat.
- KONFLIK (observasi live 23 Nov 2026): hero tampak statis di dua screenshot 5 detik, sementara di bawah hero ada gambar interaktif "CLICK ME" (scene farm full-screen) dan section pinned dengan reveal terikat scroll; klaim Fase 0 "gambar hero animasi" bertentangan dengan pengamatan ini.
- KONFLIK (observasi live 23 Nov 2026): heading hero live terbaca "STORING DATA" / "IS ONLY THE BEGINNING." dengan nav "DEVELOPERS / LEARN / PRODUCTS / BUILDERS / INTEGRATIONS" dan CTA "START BUILDING" / "GET STARTED" — berbeda dari H1 "The Data Layer" dan CTA "READ THE DOCS" yang tercatat Fase 0/Tole; perlu verifikasi ulang copy hero live.
- Layout tablet/mobile — belum terverifikasi. Halaman Learn Hub, Blog, Docs,
  Whitepaper, Faucet — isi tidak tercatat; tidak dibangun pada pass ini.
- Foto/gambar berhak cipta: stand-in abstrak, catat sebagai perbedaan.
- Konten dinamis: counter adalah data live; nilai replika snapshot 22 Nov 2026.

---

# INSTRUKSI BUILD
Bangun situs HANYA dari spesifikasi di atas. Jangan membuka situs asli lagi untuk "menambah-nambah"
di luar spesifikasi.
- Homepage: SignalOps 24/index.html — loader "0%" → header → hero (eyebrow, H1, subhead,
  dua CTA) → counter snapshot → penanda section tak tercatat → footer lima kolom.
- Ecosystem: SignalOps 24/ecosystem.html — header → "ECOSYSTEM" + "70 DAPPS" → toolbar
  pencarian + toggle "Show only featured" → 8 chip kategori → direktori dengan penanda
  (entri tidak tercatat) → footer.
- Community: SignalOps 24/community.html — header → "LET'S GET SOCIAL" + intro → penanda
  daftar komunitas → footer.
- Tautan Learn Hub/Blog/Whitepaper/Faucet/Report Abuse/Terms/Privacy/Security/Cookies/
  X/Discord memakai href="#" dengan komentar penjelas (URL tidak tercatat).
- Teknologi: HTML + CSS + JS, satu file per halaman, self-contained (inline CSS+JS).
- Gambar hero berhak cipta: stand-in abstrak, catat sebagai perbedaan di laporan verifikasi.

# VERIFIKASI (setelah build)
Buka replika dan situs asli berdampingan, scroll keduanya dari atas sampai bawah, section demi
section, halaman demi halaman. Buat laporan perbedaan dengan format: No. | Halaman | Section |
Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas
(Critical/High/Medium/Low). Urutkan dari yang paling merusak kemiripan: (1) arsitektur salah,
tipografi & pemecahan kata, model interaksi salah; (2) elemen hilang dan elemen karangan yang
harus dihapus; (3) teks diparafrase, typo "diperbaiki", angka berubah; (4) detail kecil: spasi,
tanda baca, posisi tanggal, styling tautan, warna aksen berlebihan.
Pada pass ini perbandingan berdampingan LIVE belum dilakukan — catat sebagai sisa pekerjaan.

# HASIL YANG DIHARAPKAN
1. `replika-irys-spesifikasi.md` — spesifikasi 12 section (sudah ada).
2. `replika-irys-laporan-beda.md` — laporan perbedaan (sudah ada).
3. `prompt-replika-irys-final.md` — file ini.
4. Replika hasil build: `SignalOps 24/index.html`, `SignalOps 24/ecosystem.html`, `SignalOps 24/community.html`.
