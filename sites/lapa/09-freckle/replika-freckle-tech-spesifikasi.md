# SPESIFIKASI REPLIKA — Traceline Studio
# URL: https://tracelinestudio.example
# JENIS SITUS: Company profile / landing page (produk ponsel anak — satu halaman panjang, borderline e-commerce karena langkah beli bersifat eksternal)
# Tanggal observasi: 22 Nov 2026 (research Lapa, 14:51–15:04 WIB; Fase 0, 19:06–19:09 WIB)
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: design-prompts/lapa-research-2026-11-22.md bagian "9. Traceline Studio" (observasi Fase 1)
# dan replika-website/lapa-fase-0-batch1-2026-11-22.md bagian "9. Traceline Studio" (Fase 0).
# TIDAK ada kunjungan browser baru untuk situs ini pada pass ini — spesifikasi ini
# didasarkan HANYA pada kedua berkas di atas. Yang tidak ada di kedua berkas itu
# dicatat di section 12 (YANG BELUM PASTI), JANGAN dikarang.

---

## 1. IDENTITAS
- Nama situs: Traceline Studio
- URL: https://tracelinestudio.example
- JENIS SITUS: Company profile / landing page — landing page produk untuk satu produk (ponsel anak Traceline Studio). Pada dasarnya SATU HALAMAN panjang. Borderline e-commerce karena langkah beli bersifat eksternal (toko/checkout ada di subdomain terpisah, bukan di situs ini). Bukan blog, bukan portofolio, bukan SaaS/dashboard.
- Judul halaman: tidak tercatat di kedua sumber — lihat section 12.
- Tanggal observasi: 22 Nov 2026

## 2. PETA SITUS
- Arsitektur: PADA DASARNYA SATU HALAMAN. Homepage (/) adalah satu halaman panjang — itu situsnya. Tidak ada login, paywall, atau langganan di situs ini.
- Halaman utama (ditiru dulu): Homepage — https://tracelinestudio.example — semua section dicapai lewat scroll dalam satu halaman. Tidak ada menu navigasi header di DOM — hanya tombol "Pre-Order".
- Halaman 2: Privacy — https://tracelinestudio.example — halaman terpisah, dicapai dari link footer homepage "Privacy". Isi halaman Privacy TIDAK tercatat di kedua sumber — lihat section 12.
- Tautan eksternal (terverifikasi di Fase 0): "Pre-Order" → toko eksternal https://tracelinestudio.example (checkout di subdomain terpisah tracelinestudio.example, TIDAK dibangun dalam replika ini).
- Tautan sosial di footer (Fase 0): Photos, Clips, X, VideoTube. URL tujuan masing-masing tautan sosial TIDAK tercatat — lihat section 12.
- Hierarki: homepage halaman primer; Privacy halaman legal sekunder. Urutan replikasi: homepage, lalu Privacy.
- Sifat konten: STATIS (teks marketing, spesifikasi, FAQ, ulasan). Tanpa harga/stok live di halaman ini — harga hanya ada di FAQ sebagai teks statis, dan harga/stok live ada di toko eksternal. Tidak ada tag video di DOM homepage; gaya visual berupa karakter "clay" render-3D dan gambar ponsel, dengan section showcase yang scroll/interaktif. Tanpa audio, peta, atau embed sosial. Bahasa: Inggris saja, tidak ada pengalih bahasa. Desain terang dan playful, tanpa toggle gelap/terang.

## 3. PALET WARNA (perkiraan visual)
- Latar halaman: putih ~#FFFFFF
- Aksen hijau terang (bright green): ~#00E05A (perkiraan) — dipakai pada wordmark raksasa "Traceline Studio" di animasi intro (outline lalu terisi hijau terang).
- Aksen oranye (clay orange): ~#FF7A1F (perkiraan) — dipakai pada karakter/maskot clay oranye.
- Krem (cream): ~#FFF3D6 (perkiraan) — mata besar karakter clay.
- Biru (blue): ~#2B6CB0 (perkiraan) — tali ransel biru karakter clay.
- Teks utama: hitam/abu sangat gelap ~#1A1A1A (perkiraan) — teks di atas latar putih.
- Warna-warna lain yang tercatat dari Lapa: White / Green / Orange (kategori warna galeri). Warna tab showcase ponsel (Fase 0, DOM): Blue, Lilac, Lime, Pink. Warna perangkat (research, "Meet the Device"): Green, Blue, Orange. KONFLIK antara kedua daftar warna ini dicatat di section 12 — spesifikasi ini mencatat keduanya apa adanya, tanpa memilih salah satu sebagai "yang benar".
- Semua hex di atas adalah PERKIRAAN VISUAL dari deskripsi/screenshot, bukan nilai dari stylesheet.

## 4. TIPOGRAFI
- Typeface (tercatat di Lapa): rounded sans (Rounded Fonts).
- Karakter tipografi: chunky, membulat (rounded), playful — tipografi membulat chunky adalah ciri khas situs ini, bersama karakter claymation 3D.
- Berat font: tidak tercatat secara spesifik di kedua sumber (tidak ada catatan "medium" / "bold" yang teramati) — lihat section 12. Jangan menebak berat font; replika memakai tampilan membulat chunky dengan berat yang tampak seperti aslinya (regular–medium untuk isi, lebih tebal untuk headline) dan mencatatnya sebagai pendekatan.
- Huruf: wordmark "Traceline Studio" huruf kecil semua (lowercase), membulat, raksasa di intro. Headline hero dan judul section memakai huruf kapital di awal kalimat (sentence case) seperti yang dikutip verbatim di section 7 — JANGAN diubah menjadi huruf kapital semua.
- Radius sudut: besar/membulat (rounded) — konsisten dengan tipografi membulat dan karakter clay; nilai piksel persis tidak tercatat.
- Bayangan: tidak tercatat di kedua sumber — lihat section 12.
- Garis pemisah: tidak tercatat di kedua sumber — lihat section 12.

## 5. LAYOUT UMUM
- Satu halaman panjang, latar putih, scroll-journey lambat: scrolling adalah perjalanan scroll yang lambat, maskot clay oranye naik/berjalan saat scroll.
- Header: tanpa menu navigasi di DOM — hanya tombol "Pre-Order". Posisi dan perilaku header saat scroll (fixed atau tidak) TIDAK tercatat — lihat section 12.
- Lebar maksimum container, padding sisi, dan jarak antar-section: TIDAK tercatat di kedua sumber — lihat section 12.
- Animasi intro: animasi intro PANJANG — menggambar wordmark raksasa "Traceline Studio" hijau terang lowercase membulat dalam outline, lalu terisi, sementara karakter clay oranye (mata krem besar, senyum kecil, tali ransel biru) mengintip dari bawah layar. Durasi persis animasi TIDAK tercatat.

## 6. URUTAN SECTION PER HALAMAN
Urutan section tercatat dalam DUA versi yang tidak sepenuhnya sama di kedua sumber. Keduanya dicatat di bawah ini apa adanya; konfliknya dicatat di section 12. Replika mengikuti urutan versi research (Fase 1) sebagai urutan utama, dengan section bernama DOM disisipkan pada posisi yang dicatat Fase 0 sejauh bisa dipetakan — pemetaan itu ditandai di laporan verifikasi sebagai asumsi yang belum terverifikasi.

Versi research (Fase 1, urutan naratif):
1. Animasi intro (wordmark "Traceline Studio" + karakter clay)
2. Hero — "A kids phone built for real-world adventure" + CTA "Pre-Order" dan "Learn More" + carousel 7 slide (01–07)
3. "For kids who love to touch grass."
4. "The Case for a Kids Phone" — daftar 5 poin (01–05)
5. "Meet the Device"
6. "The Traceline Studio OS"
7. "Traceline Studio Wireless"
8. "What's in the Box"
9. FAQ (accordion)
10. Footer

Versi Fase 0 (nama section dari DOM, berurutan):
1. Hero
2. "Designed for kids, not for feeds"
3. Showcase ponsel dengan 4 tab warna (Blue, Lilac, Lime, Pink)
4. "Get yours"
5. Specs
6. FAQ
7. Reviews

Halaman Privacy (/privacy): urutan section TIDAK tercatat.

## 7. PER SECTION
### 7.1 Animasi intro
- Latar: putih.
- Wordmark raksasa "Traceline Studio" — huruf kecil semua, membulat, hijau terang — digambar dalam outline terlebih dahulu, lalu terisi (filled). Animasi PANJANG.
- Karakter clay oranye mengintip dari bawah layar saat intro: mata krem besar, senyum kecil, tali ransel biru.
- TIDAK ADA teks lain yang tercatat di intro. Durasi, urutan frame, dan apakah intro bisa di-skip TIDAK tercatat.

### 7.2 Header
- TIDAK ADA menu navigasi header di DOM. Satu-satunya elemen header yang tercatat: tombol "Pre-Order".
- Tombol "Pre-Order" menaut ke toko eksternal https://tracelinestudio.example
- Logo header, posisi tombol, dan perilaku header saat scroll TIDAK tercatat di kedua sumber — lihat section 12. Replika TIDAK menambahkan logo header atau menu, karena tidak tercatat.

### 7.3 Hero
- Headline (verbatim): "A kids phone built for real-world adventure"
- Tombol CTA (verbatim, dua tombol): "Pre-Order" dan "Learn More". Tujuan tautan "Learn More" TIDAK tercatat. Tujuan "Pre-Order" adalah toko eksternal https://tracelinestudio.example
- Carousel: 7 slide, bernomor "01"–"07", dengan panah prev/next. ISI tiap slide (gambar/teks per slide) TIDAK tercatat di kedua sumber — hanya penomoran 01–07 dan adanya panah prev/next yang tercatat.
- Sub-teks hero, gambar hero, dan posisi elemen hero TIDAK tercatat selain yang di atas.
- TIDAK ADA tombol lain yang tercatat di hero.

### 7.4 "Designed for kids, not for feeds" (nama section dari DOM)
- Judul section (verbatim, dari DOM): "Designed for kids, not for feeds"
- Isi/teks lain section ini TIDAK tercatat di kedua sumber — lihat section 12.

### 7.5 "For kids who love to touch grass."
- Kalimat (verbatim): "For kids who love to touch grass."
- Konteks/section dan teks lain di sekitar kalimat ini TIDAK tercatat selain kalimat itu sendiri.

### 7.6 "The Case for a Kids Phone" — daftar 5 poin
- Judul (verbatim): "The Case for a Kids Phone"
- Daftar bernomor 01–05. Judul tiap poin (verbatim):
  - 01 "Real-World Safety" — kutipan (verbatim): "If your kid's at the park, they're at the park"
  - 02 "No Doomscrolling"
  - 03 "Built for Play"
  - 04 "Freedom from Distraction"
  - 05 "You Set the Rules"
- Teks isi/body untuk poin 02–05 TIDAK tercatat di kedua sumber — hanya judulnya yang tercatat. Teks isi untuk poin 01 selain kutipan di atas juga TIDAK tercatat. Jangan dikarang.

### 7.7 "Meet the Device" / showcase ponsel (4 tab warna)
- Judul (verbatim): "Meet the Device"
- Fakta perangkat yang tercatat (verbatim/teks persis):
  - Layar full-color ("full-color screen")
  - Ukuran 4.1-inch ("4.1-inch")
  - Usia 7+ ("7+ ages")
  - "Tougher Than Your Kid's Shoes"
  - Warna: Green, Blue, Orange
  - Tekstur matte ("matte texture")
  - Baterai bisa diganti ("replaceable battery")
- Showcase ponsel (dari DOM): 4 tab warna — "Blue", "Lilac", "Lime", "Pink". Tab mengubah tampilan ponsel showcase (model interaksi tab: klik tab mengganti warna ponsel yang ditampilkan — perilaku ini adalah model tab standar yang tercatat sebagai "4 tab warna" di DOM; warna ponsel yang tampil per tab TIDAK tercatat selain nama tabnya).
- KONFLIK WARNA: daftar warna perangkat di research (Green, Blue, Orange) berbeda dari daftar tab showcase di DOM (Blue, Lilac, Lime, Pink). Kedua daftar dicatat apa adanya; lihat section 12.

### 7.8 "The Traceline Studio OS"
- Judul (verbatim): "The Traceline Studio OS"
- Fitur yang tercatat (verbatim, nama fitur saja): calling, messaging, camera, maps, calendar.
- Kalimat (verbatim): "No Open App Store, No Browser"
- Deskripsi tiap fitur TIDAK tercatat — hanya nama fiturnya.

### 7.9 "Traceline Studio Wireless"
- Judul (verbatim): "Traceline Studio Wireless"
- Fakta yang tercatat (verbatim/teks persis): "2GB of data", "Parent Dashboard", "Traceline Studio Store".
- Deskripsi tiap item TIDAK tercatat — hanya namanya.

### 7.10 "What's in the Box"
- Judul (verbatim): "What's in the Box"
- Isi kotak yang tercatat (verbatim): "Traceline Studio phone", "Traceline Studio Case", "4 Traceline Studio Dots".
- Jumlah "4 Traceline Studio Dots" — angka 4 adalah bagian dari teks yang tercatat; jangan diubah.

### 7.11 "Get yours" (nama section dari DOM)
- Judul section (verbatim, dari DOM): "Get yours"
- Isi/teks lain section ini TIDAK tercatat di kedua sumber — lihat section 12.

### 7.12 Specs (nama section dari DOM)
- Judul section (verbatim, dari DOM): "Specs"
- Daftar spesifikasi teknis sebagai section tersendiri TIDAK tercatat di kedua sumber selain fakta perangkat di §7.7. Replika menempatkan fakta perangkat yang tercatat (§7.7: layar full-color, 4.1-inch, usia 7+, baterai bisa diganti, tekstur matte) sebagai isi section Specs, dan menandai penempatan ini sebagai asumsi di laporan verifikasi — karena sumber tidak memastikan fakta-fakta itu berada di section "Specs" atau di "Meet the Device".

### 7.13 FAQ (accordion)
- Model interaksi: accordion — klik pertanyaan untuk membuka jawabannya. Keadaan awal accordion (apakah ada item yang terbuka saat halaman dimuat) TIDAK tercatat.
- Pertanyaan dan jawaban (verbatim):
  1. "How much does Traceline Studio cost?" — "The Traceline Studio device is $199, and Traceline Studio Wireless is $25/month, including 2GB of data, with 1 month free"
  2. "When will my Traceline Studio ship?" — "December 2026"
  3. "Is there an open app store or browser?" — "No"
  4. "Who can my kid contact?" — "Parent-approved contacts only"
  5. "Is Traceline Studio right for my kid's age?" — "7+"
  6. "Is Traceline Studio a phone or a toy?" — jawaban TIDAK tercatat di kedua sumber. Jangan dikarang.
- Harga: "The Traceline Studio device is $199, and Traceline Studio Wireless is $25/month, including 2GB of data, with 1 month free" — angka $199, $25/month, 2GB, dan 1 month free JANGAN diubah. Tidak ada halaman pricing terpisah — harga hanya ada di FAQ.

### 7.14 Reviews (nama section dari DOM)
- Judul section (verbatim, dari DOM): "Reviews"
- Isi ulasan (teks ulasan, nama pengulas, rating) TIDAK tercatat di kedua sumber. Jangan dikarang.

### 7.15 Footer
- Teks (verbatim): "Traceline Studio Technologies, Inc. © 2026"
- Tautan footer (verbatim, dipisah tanda dash): X / Photos / Clips / Privacy — menurut research. Fase 0 menambahkan VideoTube sebagai tautan sosial footer. Daftar gabungan: X, Photos, Clips, VideoTube, Privacy — dipisah tanda dash ("-").
- "Privacy" menaut ke /privacy (halaman Privacy).
- URL tujuan tautan sosial (X, Photos, Clips, VideoTube) TIDAK tercatat.
- Tidak ada teks footer lain yang tercatat (tidak ada alamat, email, telepon, atau newsletter).

### 7.16 Halaman Privacy (/privacy)
- URL: https://tracelinestudio.example
- Dicapai dari link footer homepage "Privacy".
- Judul, isi, dan struktur halaman ini TIDAK tercatat di kedua sumber. Replika membangun halaman Privacy sebagai halaman terpisah dengan header/footer yang sama dan penanda "[Privacy content not captured verbatim in observation]" — jangan dikarang isinya.

## 8. KOMPONEN & INTERAKSI
- Animasi intro: wordmark "Traceline Studio" digambar outline lalu terisi hijau terang; karakter clay oranye mengintip dari bawah layar. Durasi "panjang" (tidak ada angka durasi yang tercatat). Animasi ini bersifat transien — keadaan akhirnya adalah wordmark terisi penuh; jangan bekukan keadaan outline-tengah-animasi sebagai keadaan final.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 12 gerakan. Belum teramati: 6 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Intro wordmark "Traceline Studio" bertahap | load | Saat load: logo "Traceline Studio" garis tipis hijau dengan titik hijau di atas putih; setelah 5 detik logo menjadi clay hijau 3-D solid; intro masih berjalan pada 10 detik dan 15 detik dan halaman belum bisa dipakai pada 15 detik; tidak ada kontrol "skip" yang terlihat | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 28) |
| 2 | Karakter clay oranye naik pelan saat intro | load / kontinu | Karakter oranye naik dari bawah dan posisinya tampak lebih tinggi di screenshot 5 detik / 10 detik / 15 detik; naik sangat pelan dengan sendirinya; kecepatan persis tidak tercatat | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 28) |
| 3 | Intro pinned yang digerakkan scroll | scroll | Scroll memajukan intro alih-alih menutupnya: scroll menggerakkan ponsel/perangkat hijau ke tampilan dan karakter oranye melaluinya, lalu menampilkan hero "a kids phone built for real-world adventure" dengan ponsel hijau dan pill fitur | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 28) |
| 4 | Scroll reveal pernyataan besar dan section video | scroll | Scroll lebih lanjut melewati ponsel dan menampilkan pernyataan hijau besar ("Traceline Studio is a phone that offers kids more tools to explore the world, free from feeds designed to pull them in.", "Made for real kids.") dan section video full-width dengan tombol "Mute video"; tidak ada parallax yang teramati | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 28) |
| 5 | Layar ponsel mengosong setelah hero tercapai | auto / rest | Setelah hero tercapai, layar ponsel mengosong dalam rest 5 detik (karakter oranye memudar/menghilang dari layar), menyiratkan fade/loop berwaktu; laju tidak tercatat | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 28) |
| 6 | Video section "Mute video" memutar | auto | Frame section video berubah antar observasi yang berjarak ~60 detik (anak di rumput → close-up pepohonan), konsisten dengan pemutaran video; laju autoplay tidak diukur frame-per-frame; ini bukan gambar diam | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 28) |
| 7 | Klik "Collect artifacts" mengganti layar ponsel | klik | Klik "Collect artifacts" seketika mengganti layar ponsel ke artefak guitar-pick ("indie show / river hall • sep 24, 2025") dan caption ke "Kids save the things they capture & discover…"; outline pill berpindah ke "Collect artifacts"; selesai di screenshot berikutnya | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 28) |
| 8 | Klik dot warna oranye mewarnai ulang perangkat | klik | Klik dot warna oranye seketika mewarnai ulang perangkat kembali oranye-merah dan menambahkan cincin seleksi pada dot, dengan halaman auto-scroll untuk menengahkan perangkat | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 28) |
| 9 | Carousel hero 7 slide | klik | Slide 01–07 berganti via panah prev/next; isi slide tidak tercatat | tidak tercatat | Terverifikasi (sumber: riset) |
| 10 | Tab warna showcase | klik | Klik tab mengganti warna ponsel showcase; 4 tab: Blue, Lilac, Lime, Pink; warna ponsel per tab tidak tercatat selain nama tabnya | tidak tercatat | Terverifikasi (sumber: riset) |
| 11 | FAQ accordion | klik | Klik pertanyaan membuka/menutup jawaban; keadaan awal tidak tercatat | tidak tercatat | Terverifikasi (sumber: riset) |
| 12 | Hover "Pre-Order" tanpa perubahan jelas | hover | Hover "Pre-Order" tidak menghasilkan perubahan jelas (tombol tetap oranye); tampak semi-transparan di atas video dalam satu frame, yang mungkin efek scroll/posisi, bukan hover | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 28) |
| 13 | Klaim "tidak ada video di DOM homepage" | — | Klaim lama bahwa tidak ada tag video di DOM homepage dan tidak ada video; bertentangan dengan baris 6 — frame video berubah ~60 detik, konsisten dengan pemutaran video | tidak tercatat | TIDAK terverifikasi di observasi live 23 Nov 2026 (batch 28): section video "Mute video" memutar, bukan gambar diam |
| 14 | Auto-play carousel hero | auto | Apakah carousel auto-play atau hanya manual tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati carousel 30 detik tanpa klik, catat apakah slide berganti sendiri |
| 15 | Kecepatan, posisi, dan keyframe maskot scroll-journey | scroll | Kecepatan, posisi, dan keyframe gerakan maskot tidak tercatat; kecepatan naik karakter intro juga tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll pelan, catat posisi dan keyframe gerakan maskot |
| 16 | Apakah intro berakhir sendiri tanpa scroll | auto | Apakah intro pernah berakhir sendiri tanpa scroll tidak teramati; intro masih berjalan pada 15 detik dan scroll memajukannya | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: biarkan halaman tanpa scroll >15 detik, catat apakah intro selesai sendiri dan kapan |
| 17 | Efek toggle "Mute video" | klik | Efek toggle tombol "Mute video" tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik "Mute video", catat apakah suara/gambar video berubah |
| 18 | Tujuan "Pre-Order" | klik | Tujuan "Pre-Order" tidak diklik (alur pembelian) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik "Pre-Order" dan catat tujuan/alur pembelian |
|
- Scroll-journey: maskot clay oranye naik/berjalan saat scroll — scrolling lambat, maskot bergerak mengikuti scroll. Kecepatan, posisi, dan keyframe gerakannya TIDAK tercatat.
- Carousel hero: 7 slide (01–07), panah prev/next yang bisa diklik. Isi slide TIDAK tercatat. Apakah carousel auto-play atau hanya manual TIDAK tercatat.
- Tab warna showcase: 4 tab (Blue, Lilac, Lime, Pink); klik tab mengganti warna ponsel showcase. Warna ponsel per tab TIDAK tercatat selain nama tabnya.
- FAQ accordion: klik pertanyaan membuka/menutup jawaban. Keadaan awal TIDAK tercatat.
- Tombol "Pre-Order": menaut ke toko eksternal https://tracelinestudio.example Tombol "Learn More": tujuan TIDAK tercatat.
- State komponen: loading state = animasi intro (satu-satunya loading state yang tercatat). Empty/no-data state: tidak ada di situs ini. Error state: tidak ada di situs ini. Hover state: tidak tercatat sistematis. Filter/sort/search: tidak ada di situs ini. Pagination/load more/infinite scroll: tidak ada di situs ini (carousel 01–07 bukan pagination halaman).
- Karakter clay dan gambar ponsel adalah render 3D / gambar berhak cipta — replika memakai pengganti paling mirip (bentuk bulat/clay-style CSS-SVG) dan mencatatnya sebagai perbedaan di laporan verifikasi.
## 9. ALUR (jika ada)
- Alur beli: klik "Pre-Order" (di header dan/atau hero) → toko eksternal https://tracelinestudio.example → checkout di subdomain terpisah tracelinestudio.example. Toko/checkout TIDAK dibangun dalam replika ini (di luar peta situs tracelinestudio.example).
- Tidak ada alur form, keranjang, atau pencarian di situs tracelinestudio.example sendiri.
- Tidak ada transaksi yang bisa diselesaikan di situs ini; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Ukuran viewport observasi: tidak tercatat secara spesifik di kedua sumber (research mencatat "scroll sections rendered sparsely" — section-section scroll-journey hanya ter-render sebagian di sesi observasi).
- Layout desktop, tablet, dan mobile BELUM TERVERIFIKASI satu per satu — jangan ditebak dari satu ukuran layar. Replika memakai layout satu kolom yang menyempit di layar kecil sebagai fallback dasar, dan mencatatnya sebagai asumsi di laporan verifikasi.

## 11. YANG TIDAK ADA
- Tidak ada menu navigasi header (hanya tombol "Pre-Order").
- Tidak ada halaman pricing terpisah — harga hanya ada di FAQ.
- Tidak ada toko/checkout di tracelinestudio.example — toko ada di subdomain eksternal tracelinestudio.example.
- Tidak ada form apa pun yang tercatat di homepage (tidak ada form kontak, pencarian, signup newsletter, atau form login).
- Tidak ada popup, modal, atau banner persetujuan cookie yang tercatat.
- Tidak ada video di DOM homepage (tidak ada tag video); tidak ada audio, peta, atau embed sosial.
- Tidak ada pengalih bahasa (Inggris saja); tidak ada toggle gelap/terang (desain terang saja).
- Tidak ada pagination, "load more", atau infinite scroll; tidak ada filter/sort/search.
- Tidak ada login/akun, keranjang, atau harga live di halaman ini.

## 12. YANG BELUM PASTI
- KONFLIK WARNA (perlu dicek ulang di situs asli): research "Meet the Device" mencatat warna perangkat Green, Blue, Orange; DOM Fase 0 mencatat 4 tab warna showcase Blue, Lilac, Lime, Pink. Kedua daftar dicatat apa adanya di §3 dan §7.7. Jangan memilih salah satu dan membuang yang lain.
- KONFLIK VIDEO (terverifikasi live 23 Nov 2026, batch 28): §11/§2 lama menyatakan tidak ada tag video di DOM homepage, tetapi frame section video "Mute video" berubah antar observasi ~60 detik (anak di rumput → close-up pepohonan), konsisten dengan pemutaran video — klaim tidak ada video TIDAK terverifikasi; laju autoplay tidak tercatat. Intro juga terverifikasi sebagai pinned yang digerakkan scroll (scroll memajukannya, bukan menutupnya) dan belum bisa dipakai pada 15 detik tanpa scroll; apakah intro berakhir sendiri tanpa scroll BELUM TERAMATI.
- KONFLIK/SELISIH URUTAN SECTION (perlu dicek ulang di situs asli): urutan naratif research (§6 versi research) vs nama section dari DOM (§6 versi Fase 0) tidak sepenuhnya sama — posisi "Designed for kids, not for feeds", "Get yours", "Specs", dan "Reviews" relatif terhadap section research ("The Case for a Kids Phone", "Meet the Device", "The Traceline Studio OS", "Traceline Studio Wireless", "What's in the Box") tidak terverifikasi. Replika mengikuti urutan research dengan section DOM disisipkan, dan pemetaan itu dicatat sebagai asumsi di laporan verifikasi.
- Isi carousel hero slide 01–07 — hanya penomoran dan panah prev/next yang tercatat; gambar/teks tiap slide tidak tercatat. Jangan dikarang.
- Isi section "Designed for kids, not for feeds" — hanya judulnya yang tercatat.
- Isi section "Get yours" — hanya judulnya yang tercatat.
- Isi section "Specs" sebagai section tersendiri — hanya judulnya yang tercatat; fakta perangkat di §7.7 mungkin berasal dari "Meet the Device", bukan dari "Specs".
- Isi section "Reviews" — hanya judulnya yang tercatat; tidak ada teks ulasan, nama pengulas, atau rating yang tercatat.
- Teks isi/body poin 02–05 "The Case for a Kids Phone" — hanya judul tiap poin yang tercatat (dan satu kutipan untuk poin 01).
- Deskripsi tiap fitur "The Traceline Studio OS" (calling, messaging, camera, maps, calendar), tiap item "Traceline Studio Wireless" (2GB of data, Parent Dashboard, Traceline Studio Store), dan tiap item "What's in the Box" selain namanya — tidak tercatat.
- Jawaban FAQ "Is Traceline Studio a phone or a toy?" — tidak tercatat.
- Tujuan tautan "Learn More" (hero) — tidak tercatat.
- URL tujuan tautan sosial footer (X, Photos, Clips, VideoTube) — tidak tercatat.
- Judul halaman (title tag), logo header, posisi header, perilaku header saat scroll — tidak tercatat.
- Sub-teks hero dan gambar hero selain yang tercatat di §7.3 — tidak tercatat.
- Berat font persis, ukuran font, line-height, radius sudut (nilai px), bayangan, garis pemisah, lebar container, padding sisi, jarak antar-section — tidak tercatat.
- Durasi animasi intro; kecepatan/posisi maskot scroll-journey; apakah carousel auto-play; keadaan awal accordion FAQ — tidak tercatat.
- Halaman Privacy (/privacy): judul dan isi TIDAK tercatat sama sekali — hanya URL dan sumber tautannya yang terverifikasi.
- Layout tablet/mobile — belum terverifikasi.
- Halaman di balik login/paywall: tidak ada — tidak ada halaman seperti itu di situs ini.
- Konten dinamis: tidak ada konten dinamis yang tercatat di situs ini (harga/stok live ada di toko eksternal, bukan di halaman ini).
- Foto/gambar berhak cipta: karakter clay 3D dan gambar ponsel tidak bisa disalin mentah — replika memakai pengganti paling mirip (bentuk bulat/clay-style CSS-SVG) dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Keterbatasan observasi (dari research): Maxima Therapy dan Traceline Studio adalah scroll-journey panjang yang visualnya hanya ter-render sebagian di sesi observasi, jadi detail visual dikoroborasi oleh rekaman Lapa — detail yang tidak ada di kedua sumber tetap tidak dikarang.
