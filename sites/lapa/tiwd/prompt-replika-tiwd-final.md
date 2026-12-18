# PROMPT FINAL — REPLIKA 1:1 Forma Studio Lab (formastudiolab.example)
# URL: https://formastudiolab.example
# JENIS SITUS: TIDAK DAPAT DITENTUKAN — situs TIDAK TERVERIFIKASI live
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (fetch gagal HTTP 429) | Fase 0: 22 Nov 2026
#   (browser — halaman error Netlify, dikonfirmasi lewat reload)
# Catatan: hex adalah perkiraan visual. TIDAK ADA hex atau nama font yang dipublikasikan
#   untuk situs ini — semua nilai warna/tipografi adalah ARAH DESAIN dari audit Tole,
#   bukan nilai observasi dan bukan nilai stylesheet.
# Spesifikasi lengkap: replika-tiwd-spesifikasi.md. Laporan perbedaan:
# replika-tiwd-laporan-beda.md. Replika hasil build: Forma Studio Lab/index.html.
# STATUS KRITIS: SITUS TIDAK TERVERIFIKASI LIVE. Fase 0 hanya mendapat halaman error
#   Netlify "Site not available — This site has been paused as it reached its usage
#   limits." Replika ini HANYA didasarkan pada deskripsi galeri Lapa Ninja yang
#   terverifikasi + rekonstruksi di generation prompt Tole. Replika ini TIDAK BISA
#   dinyatakan final tanpa observasi live ulang setelah situs kembali online.
# Replika ini hanya untuk belajar dan referensi desain, bukan untuk dipublikasikan
# sebagai produk lain.

---

# PERAN
Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design,
UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web
Design, Accessibility, dan Modern Web Design Trends. Tugasmu: bangun ulang website
Forma Studio Lab (https://formastudiolab.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks,
angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah,
atau "memperbaiki" apa pun. Karena situs asli TIDAK PERNAH bisa diamati live pada
22 Nov 2026, bangun HANYA dari spesifikasi Fase 2 (replika-tiwd-spesifikasi.md), yang
membedakan dengan jelas mana yang terverifikasi dari galeri Lapa Ninja dan mana yang
rekonstruksi Tole — dan JANGAN mengarang apa pun di luar spesifikasi itu.

# ATURAN PALING PENTING (pelanggaran di bawah ini adalah kesalahan yang paling sering terjadi)
- SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil,
  jangan ubah tanda baca. Satu-satunya copy terverifikasi adalah kalimat galeri ini,
  dan harus tampil PERSIS seperti ini:
  "Master typography driven web layouts and become a more confident designer by learning editorial style web design to master grids, typography, artdirection, hierarchy, spacing and more. Course by Gil Huybrecht."
  Perhatikan: "artdirection" SATU KATA (tanpa spasi), "typography driven" tanpa tanda
  hubung, "Course by Gil Huybrecht" bagian dari kalimat yang sama. JANGAN membagi kalimat
  ini menjadi headline + supporting line dan JANGAN mengubah "by learning" menjadi "Learn"
  seperti yang dilakukan generation prompt lama Tole.
- Kelima kata skill disalin PERSIS dari kalimat galeri (huruf kecil, "artdirection" satu
  kata): grids, typography, artdirection, hierarchy, spacing.
- JANGAN PERBAIKI TYPO/EJAAN ASLI. "artdirection" tetap "artdirection".
- JANGAN UBAH ANGKA, HARGA, TANGGAL. Tidak ada harga, tanggal, atau angka lain yang
  tercatat — JANGAN mengarangnya. Tanggal terbit galeri 2025-04-01 (Lapa Inspiration #13)
  adalah metadata galeri, bukan konten situs.
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup,
  banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau
  hiasan lain yang tidak ada di spesifikasi. KHUSUS: JANGAN mengarang deskripsi satu
  baris per skill, JANGAN mengarang judul lesson, JANGAN mengarang bio instruktur,
  JANGAN mengarang teks copyright — semuanya TIDAK TERCATAT dan di replika hanya berupa
  penanda berlabel "[…not recorded…]". JANGAN mengarang harga — tidak ada harga di mana pun.
- JANGAN UBAH MODEL INTERAKSI. Tidak ada interaksi yang terobservasi live — jangan
  membangun animasi word-by-word, stagger on scroll, atau hover-shift pada baris
  curriculum seperti yang diminta generation prompt lama Tole. Semua item skill tampil
  sekaligus secara statis. Tombol "Enrol" tidak mengarah ke alur apa pun (tidak ada
  alur enrolment yang terverifikasi; tidak ada form/checkout).
- JANGAN UBAH ARSITEKTUR HALAMAN. Satu halaman (index.html) mengikuti rekonstruksi Tole;
  jangan tambah halaman anak yang isinya tidak tercatat.
- JANGAN PINDAH ELEMEN. "Course by Gil Huybrecht" adalah bagian dari kalimat galeri —
  tetap di dalam kalimat itu, bukan dipindah menjadi heading terpisah.
- JANGAN UBAH BERAT FONT. Display bold sesuai arahan Tole — jangan dibuat extra-bold.
- JANGAN BEKUKAN ANIMASI TRANSIEN. Tidak ada animasi transien yang terobservasi; tidak
  ada yang dibekukan.
- ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Tidak ada foto situs asli yang tersedia — replika
  tidak memakai gambar sama sekali; visual hero adalah tipografinya sendiri.
- JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru dari spesifikasi,
  bukan mendesain ulang.
- Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan sumber,
  JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI (spesifikasi section 12).

# SPESIFIKASI RINGKAS (lengkapnya di replika-tiwd-spesifikasi.md)
- Identitas: Forma Studio Lab, https://formastudiolab.example jenis situs TIDAK DAPAT DITENTUKAN, observasi 22 Nov 2026.
- Palet (ARAH DESAIN Tole — perkiraan, bukan nilai asli): latar kertas terang #f7f4ee,
  teks tinta nyaris hitam #141414, teks sekunder #555555, garis #d8d2c6, satu aksen
  diredam #a33b2e dipakai hemat hanya untuk tautan, tombol enrolment, dan label kecil.
  Tanpa gradien, tanpa panel berwarna, tanpa warna lain.
- Tipografi (ARAH DESAIN Tole — tanpa nama font yang diklaim): sans-serif editorial
  oversized bold untuk display/heading, sans-serif bersih untuk body, line-height lega,
  kontras skala besar antara display dan body. Tanpa serif, tanpa font dekoratif.
- Layout: satu kolom tengah, lebar maksimum, padding sisi, jarak antar-section lega,
  garis hairline antar-section, sudut tajam, tanpa bayangan.
- Urutan section (REKONSTRUKSI Tole — bukan urutan teramati): top bar ("Forma Studio Lab" + Course /
  Curriculum / Instructor / Enrol + tombol "Enrol") → hero (kalimat galeri verbatim +
  tombol "Enrol") → "What you will master" (lima skill + penanda, tanpa deskripsi
  karangan) → "Curriculum" (heading + penanda saja, tanpa lesson) → "Instructor"
  ("Gil Huybrecht" + penanda, tanpa bio/foto karangan) → enrolment CTA (pengulangan
  kalimat galeri + tombol "Enrol", tanpa harga) → footer ("Forma Studio Lab" + penanda copyright).
- Satu baris anotasi replika berlabel jelas di bawah footer menyatakan halaman ini
  dibangun hanya dari deskripsi galeri dan situs live tidak terverifikasi — baris ini
  BUKAN bagian situs asli dan harus dihapus bila situs sudah terverifikasi.
- Responsif: fluid type (clamp) agar headline tidak overflow di layar kecil; layout
  tablet/mobile BELUM TERVERIFIKASI — fallback dasar, bukan layout asli.
- Yang TIDAK ADA: harga, jumlah/format lesson, deskripsi skill, judul lesson, bio/foto
  instruktur, teks copyright, video/audio/peta/3D, form/pencarian/keranjang/checkout,
  popup/modal/banner cookie/newsletter, animasi entrance/stagger/hover, loader,
  pengalih bahasa, toggle gelap/terang.

### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 8 gerakan. Belum teramati: 11 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---------|--------|----------|-----------------|--------|
| 1 | Layar awal putih kosong sebelum hero ter-render | load | Tampilan pertama putih kosong tanpa teks preloader dan tanpa elemen interaktif; hero ter-render selama rest 5 detik; load-to-usable ~5 detik putih kosong | tidak tercatat | Terverifikasi (observasi live Chrome Jo, 23 Nov 2026) |
| 2 | Slideshow gambar hero berganti | otomatis (kontinu) | Gambar hero berubah di setiap observasi ~5 detik (interior ruangan dengan band "SUBSCRIBE", lalu interior dengan mockup website "INGRAO", lalu lily pink dengan "IDEAS WORTH RALLYING AROUND", lalu lipstik merah) | tidak tercatat | Terverifikasi (observasi live Chrome Jo, 23 Nov 2026) |
| 3 | Gambar hero pinned saat scroll | scroll | Gambar hero tetap full-screen sementara teks scroll di atasnya | tidak tercatat | Terverifikasi (observasi live Chrome Jo, 23 Nov 2026) |
| 4 | Heading dan kartu lesson reveal saat scroll; 12 lesson strip horizontal | scroll | Lebih ke bawah, heading dan kartu lesson reveal, dan 12 lesson membentuk strip horizontal ("What is editorial design (07:38)", "Typography fundamentals (42:18)", "Grid fundamentals (17:11)", "Art direction (19:40)"…) | tidak tercatat | Terverifikasi (observasi live Chrome Jo, 23 Nov 2026) |
| 5 | "Enroll now" di nav atas bergaris bawah | hover | Tautan "Enroll now" mendapat underline saat hover | tidak tercatat | Terverifikasi (observasi live Chrome Jo, 23 Nov 2026) |
| 6 | "Learn more" meng-scroll halaman ke bawah | klik | Klik "Learn more" meng-scroll 923 px ke bawah dalam satu langkah | tidak tercatat | Terverifikasi (observasi live Chrome Jo, 23 Nov 2026) |
| 7 | "+ Show chapters (7)" mengembang daftar chapter | klik | Klik "+ Show chapters (7)" di bawah "Art direction (19:40)" mengembang daftar chapter seketika (1 What is art direction? … 7 Eliminating subjective feedback); label tombol tetap "+ Show chapters (7)" setelah mengembang | tidak tercatat | Terverifikasi (observasi live Chrome Jo, 23 Nov 2026) |
| 8 | Strip lesson horizontal bergeser | scroll/klik | Strip lesson horizontal bergeser sehingga satu percobaan klik pada tombol lesson-1 gagal sebagai "not visible"; kontrol yang sama lalu berhasil diklik pada kartu Art direction | tidak tercatat | Terverifikasi (observasi live Chrome Jo, 23 Nov 2026) |
| 9 | Headline hero muncul kata demi kata | load | Headline tampil kata demi kata saat load | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 10 | Lima item skill stagger saat scroll | scroll | Item skill muncul satu per satu berurutan saat scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 11 | Hover baris curriculum bergeser + panah muncul | hover | Baris bergeser sedikit dan panah muncul saat hover | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 12 | Smooth scrolling antar-section | klik | Klik nav menggulir halus ke section terkait | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 13 | Loader/preloader situs | load | Layar loader tampil sebelum konten | tidak tercatat | TIDAK terverifikasi di observasi (observasi live Chrome Jo, 23 Nov 2026: tampilan pertama putih kosong tanpa teks preloader — tidak ada layar loader yang teramati) |
| 14 | Klik "Enroll now" / "Enroll in the course" | klik | Tujuan/animasi setelah klik tombol enrolment | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik tombol dan amati alur sign-up (tidak diklik pada observasi ini — tidak ada sign-up yang diizinkan) |
| 15 | Klik "Join waitlist" (harga €99/bulan selama 5 bulan, €399 Course, €1299 Course Pro) | klik | Tujuan/animasi setelah klik tombol waitlist | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik tombol dan amati alur waitlist/pembelian (tidak diklik pada observasi ini) |
| 16 | Pergantian tab Lessons/Resources | klik | Panel berganti saat tab diklik | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik tab dan amati transisi panel |
| 17 | Accordion FAQ | klik | Item FAQ mengembang/menciut saat diklik | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik item FAQ dan amati ekspansi |
| 18 | Carousel testimonial | otomatis/klik | Testimonial berganti (otomatis atau via kontrol) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati pergantian testimonial dan kontrolnya |
| 19 | Tombol "Back to top" | klik | Klik menggulir kembali ke atas halaman | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: cari tombol dan klik, amati perilaku scroll |

# BATASAN YANG JUJUR
- Situs TIDAK TERVERIFIKASI live: Fase 0 mendapat halaman error Netlify (situs di-pause
  karena mencapai batas penggunaan); fetch Tole gagal HTTP 429. Replika ini TIDAK BISA
  dinyatakan final tanpa observasi live ulang setelah situs kembali online.
- Perbandingan berdampingan LIVE belum dilakukan — situs asli tidak bisa dibuka.
- Hex dan nama font TIDAK ADA yang terverifikasi — semua nilai warna adalah perkiraan/
  arah desain dari audit Tole; tipografi memakai tumpukan sans-serif sistem.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified", bukan ditebak.
- Foto/gambar berhak cipta tidak disalin — replika tidak memakai gambar sama sekali.
