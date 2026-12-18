# SPESIFIKASI REPLIKA — Forma Studio Lab (formastudiolab.example)
# URL: https://formastudiolab.example
# JENIS SITUS: TIDAK DAPAT DITENTUKAN — situs TIDAK TERVERIFIKASI live (lihat di bawah).
#   Sumber galeri (Lapa Ninja) menyebutnya "Course — typography-driven web design",
#   tapi jenis/peta situs/konten TIDAK PERNAH diamati live, jadi TIDAK dinyatakan di sini.
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (fetch gagal HTTP 429). Fase 0: 22 Nov 2026
#   (browser — situs gagal dimuat, error Netlify, dikonfirmasi lewat reload).
# Catatan: hex adalah perkiraan visual. TIDAK ADA hex atau nama font yang dipublikasikan
#   di sumber mana pun untuk situs ini — semua nilai warna dan tipografi di bawah ini
#   adalah ARAH DESAIN dari audit Tole (bukan nilai observasi, bukan nilai stylesheet)
#   dan ditandai sebagai demikian di tiap tempat muncul.
# Sumber: ~/workspace/handoff-tole-98-sites/lapa-ninja/02-tiwd/prompt.md (catatan Fase 1 Tole)
#   dan ~/workspace/replika-website-tole/lapa-fase-0-batch1-2026-11-22.md (Fase 0, bagian 2).
# STATUS KRITIS: SITUS TIDAK TERVERIFIKASI LIVE. Fase 0 (22 Nov 2026) hanya mendapat
#   halaman error Netlify "Site not available — This site has been paused as it reached
#   its usage limits." Catatan Tole sendiri menyatakan NOT VERIFIED (fetch HTTP 429).
#   Spesifikasi ini HANYA didasarkan pada deskripsi galeri Lapa Ninja yang terverifikasi
#   + instruksi rekonstruksi di generation prompt Tole. SEMUA section, label, dan struktur
#   di bawah ini — kecuali SATU kalimat galeri yang terverifikasi — adalah REKONSTRUKSI
#   yang diberi label sumbernya di section 12, BUKAN fakta observasi live.

---

## 1. IDENTITAS
- Nama situs: Forma Studio Lab
- URL: https://formastudiolab.example
- JENIS SITUS: TIDAK DAPAT DITENTUKAN (tidak terverifikasi live). Sumber galeri Lapa Ninja menggambarkannya sebagai "Course — typography-driven web design. Course by Gil Huybrecht" — itu deskripsi galeri, bukan hasil observasi live situsnya. Jenis situs TIDAK dinyatakan sebagai fakta di sini; lihat section 12.
- Judul halaman (title tag): tidak tercatat di sumber mana pun — lihat section 12.
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026; Fase 0: 22 Nov 2026 (browser).
- Sumber observasi: halaman galeri Lapa Ninja dibuka live 22 Nov 2026 (deskripsi kursus dan tanggal terbit terverifikasi); situs live https://formastudiolab.example TIDAK PERNAH terbuka — fetch Tole gagal HTTP 429 (rate limit), Fase 0 mendapat halaman error Netlify "Site not available — This site has been paused as it reached its usage limits. Visit your Netlify dashboard for more details." (dikonfirmasi lewat reload). Pencarian web oleh Tole hanya mengembalikan silabus universitas "Typography & Interaction" yang tidak terkait; tidak ada copy turunan pencarian yang dipakai.
- Satu-satunya copy terverifikasi dari galeri (verbatim, kata per kata):
  "Master typography driven web layouts and become a more confident designer by learning editorial style web design to master grids, typography, artdirection, hierarchy, spacing and more. Course by Gil Huybrecht."
  Perhatikan ejaan persisnya: "artdirection" ditulis SATU KATA (tanpa spasi) di kalimat galeri; "typography driven" tanpa tanda hubung; "Course by Gil Huybrecht" adalah bagian dari kalimat yang sama, bukan baris terpisah yang terverifikasi.
- Entri galeri: Lapa Ninja — Published 2025-04-01 (Lapa Inspiration #13); halaman galeri https://formastudiolab.example tidak ada skor galeri yang dipublikasikan di halaman galeri Lapa Ninja.

## 2. PETA SITUS
- Arsitektur: TIDAK DAPAT DITENTUKAN — situs tidak pernah dimuat live, jadi tidak diketahui apakah satu halaman atau banyak halaman. JANGAN ditebak.
- Rekonstruksi Tole (generation prompt, BUKAN observasi): satu halaman (single-page) dengan urutan top bar → hero → "What you will master" → curriculum/lessons → instructor → enrolment CTA → footer. Struktur ini adalah rekonstruksi dari konvensi halaman kursus, bukan peta situs yang teramati. Build pada pass ini mengikuti rekonstruksi itu (satu file index.html) karena tidak ada peta situs lain yang tersedia — lihat section 12.
- Halaman login/paywall: tidak diketahui — tidak ada halaman yang bisa diamati.
- Sifat konten: tidak dapat ditentukan dari live site. Menurut deskripsi galeri, kontennya adalah halaman kursus (copy marketing statis, menurut sifatnya) — ini inferensi dari jenis kursus, bukan observasi. Tidak ada video, audio, peta, 3D, atau embed yang terverifikasi. Bahasa: Inggris (kalimat galeri berbahasa Inggris). Mode gelap/terang: tidak diketahui.

## 3. PALET WARNA (ARAH DESAIN dari audit Tole — BUKAN nilai observasi, BUKAN nilai stylesheet)
- Tidak ada hex yang dipublikasikan di halaman galeri dan tidak ada warna yang bisa diamati live. JANGAN klaim palet di bawah ini sebagai palet situs asli.
- Arah desain yang dinyatakan audit Tole: "restrained, print-like palette: a light paper background, near-black ink text, and a single accent used sparingly." Generation prompt Tole menambahkan: "light paper-like background, near-black ink text, and a single muted accent used sparingly for links, the enrolment button, and small labels. No extra colours, no gradients, no coloured panels — the type is the colour."
- Nilai perkiraan yang dipakai di build (PERKIRAAN, bukan nilai terverifikasi):
  - Latar kertas terang (paper): #f7f4ee (perkiraan visual — arah desain Tole, bukan nilai asli).
  - Teks tinta nyaris hitam (ink): #141414 (perkiraan visual — arah desain Tole, bukan nilai asli).
  - Teks sekunder: #555555 (perkiraan visual).
  - Garis pemisah tipis: #d8d2c6 (perkiraan visual).
  - Aksen tunggal yang diredam (muted accent), dipakai hemat hanya untuk tautan, tombol enrolment, dan label kecil: #a33b2e (perkiraan visual — warna aksen spesifik TIDAK PERNAH disebutkan di sumber mana pun; nilai ini adalah pilihan build mengikuti arahan "single muted accent", bukan nilai asli).
- Tidak ada gradien, tidak ada panel berwarna, tidak ada warna lain.

## 4. TIPOGRAFI
- Tidak ada nama font yang dipublikasikan di sumber mana pun. JANGAN karang nama font.
- Arah desain audit Tole: "Oversized bold editorial sans-serif display type for the hero and section headings; a clean readable sans-serif for body copy; generous line-height and letter-spacing used deliberately as a design feature. Show the grid: visible alignment, strong hierarchy, big scale contrasts between display and body sizes. No serif, no decorative fonts."
- Build memakai tumpukan sans-serif sistem (system-ui / Helvetica / Arial) — bukan klaim font asli; hanya sarana agar tipografi editorial tersaji tanpa mengarang nama font.
- Berat font: display BOLD (sesuai arahan Tole "oversized bold editorial sans-serif"); body regular. Berat spesifik asli TIDAK terverifikasi — jangan klaim.
- Ukuran relatif: display hero sangat besar (fluid, clamp-based agar tidak overflow di layar kecil — teknik build dari generation prompt Tole, bukan perilaku teramati); heading section besar; body jauh lebih kecil. Kontras skala besar antara display dan body adalah bagian dari arah desain.
- Radius sudut: tidak tercatat — build memakai sudut tajam (0) sesuai karakter editorial/print; ini asumsi build, bukan observasi.
- Bayangan: tidak ada (sesuai arahan "no coloured panels", karakter print).

## 5. LAYOUT UMUM
- Karakter (arah desain Tole, bukan observasi): editorial, Swiss/print-inspired, confident. Halaman adalah "portfolio of the teaching" — grid terlihat, hierarki kuat, spacing lega.
- Layout build (mengikuti rekonstruksi Tole): satu kolom tengah dengan lebar maksimum, padding sisi, jarak antar-section lega, garis pemisah hairline tipis antar-section, label kecil di atas heading section.
- Lebar maksimum, padding sisi, dan jarak antar-section persis TIDAK tercatat di sumber mana pun — nilai di build adalah pilihan build mengikuti arahan "generous spacing", bukan nilai asli. Lihat section 12.

## 6. URUTAN SECTION PER HALAMAN
Homepage — REKONSTRUKSI dari generation prompt Tole (BUKAN urutan teramati live):
1. Top bar — wordmark "Forma Studio Lab" kiri; tautan (Course, Curriculum, Instructor, Enrol) dan tombol enrolment kanan
2. Hero — kalimat galeri terverifikasi sebagai headline + satu tombol enrolment di bawahnya
3. "What you will master" — lima skill dari kalimat terverifikasi
4. Curriculum / lessons outline — daftar bernomor (rekonstruksi)
5. Instructor block — "Course by Gil Huybrecht" (rekonstruksi)
6. Enrolment CTA — pengulangan janji hero satu baris + satu tombol enrolment (rekonstruksi)
7. Footer — wordmark "Forma Studio Lab" + copyright (rekonstruksi)
Catatan: TIDAK ADA satu pun urutan section di atas yang terverifikasi live. Urutan ini mengikuti generation prompt Tole apa adanya, dengan label sumber di section 12.

## 7. PER SECTION
### 7.1 Top bar (REKONSTRUKSI — dari generation prompt Tole, bukan observasi)
- Kiri: wordmark "Forma Studio Lab".
- Kanan: tautan "Course", "Curriculum", "Instructor", "Enrol" (urutan seperti di generation prompt Tole) dan satu tombol enrolment.
- Label tombol enrolment: "Enrol" (diambil dari label tautan nav Tole — teks tombol persis TIDAK tercatat di sumber mana pun; lihat section 12).
- Tidak ada yang terverifikasi tentang header asli: logo, menu, CTA, perilaku saat scroll — semuanya tidak diketahui.

### 7.2 Hero (SATU-SATUNYA section dengan copy terverifikasi)
- Headline (verbatim, dari kalimat galeri Lapa Ninja — SALIN PERSIS, termasuk "artdirection" satu kata):
  "Master typography driven web layouts and become a more confident designer by learning editorial style web design to master grids, typography, artdirection, hierarchy, spacing and more. Course by Gil Huybrecht."
- Generation prompt Tole MEMBAGI kalimat ini menjadi headline ("Master typography driven web layouts and become a more confident designer") + supporting line ("Learn editorial style web design to master grids, typography, artdirection, hierarchy, spacing and more. Course by Gil Huybrecht."). Pembagian itu MENGUBAH kata "by learning" menjadi "Learn" — build pada pass ini TIDAK mengikuti pembagian itu: kalimat penuh ditampilkan verbatim sebagai headline, karena kalimat penuh itulah satu-satunya copy terverifikasi. Penyimpangan sadar dari generation prompt Tole ini dicatat di laporan verifikasi.
- Satu tombol enrolment di bawah headline (rekonstruksi Tole). TIDAK ADA harga di hero — generation prompt Tole sendiri melarang mengarang harga.
- Tidak ada gambar/foto hero yang terverifikasi. Generation prompt Tole merekomendasikan "oversized live type specimens as the hero visual instead of a generic course image" — itu rekomendasi audit, dan build ini mengikuti rekomendasi itu dalam arti: visual hero ADALAH tipografinya sendiri (tidak ada gambar).

### 7.3 "What you will master" (REKONSTRUKSI — heading dan struktur dari generation prompt Tole; nama skill dari kalimat terverifikasi)
- Heading section (rekonstruksi Tole): "What you will master"
- Lima item, satu per skill yang disebut dalam kalimat terverifikasi — nama skill disalin PERSIS dari kalimat galeri (huruf kecil, "artdirection" satu kata):
  1. grids
  2. typography
  3. artdirection
  4. hierarchy
  5. spacing
- Deskripsi satu baris per skill: generation prompt Tole meminta tiap item punya "one-line description" TETAPI TIDAK MENYEDIAKAN ISINYA — deskripsi itu tidak ada di sumber mana pun, jadi TIDAK DIBANGUN. Di replika tiap item hanya menampilkan nama skill + penanda "[One-line description not recorded — not verified live]". JANGAN dikarang.
- Penomoran: generation prompt Tole tidak menentukan penomoran untuk section ini — build memakai penomoran 01–05 sebagai penanda editorial; ini pilihan build, bukan observasi.

### 7.4 Curriculum / lessons outline (REKONSTRUKSI — dari generation prompt Tole)
- Heading (rekonstruksi Tole): "Curriculum" (label ini berasal dari tautan nav "Curriculum" di generation prompt Tole; heading section persis TIDAK tercatat).
- Isi: generation prompt Tole meminta "a numbered list of lesson groups in editorial style" dengan judul "tentang grids, typography, art direction, hierarchy and spacing" TETAPI TIDAK MENYEDIAKAN SATU PUN JUDUL LESSON. Tidak ada judul lesson yang tercatat di sumber mana pun — jadi TIDAK ADA lesson yang dibangun. Section ini di replika hanya berisi heading + penanda "[Lesson titles not recorded — the live site was never observed; do not invent prices or dates]".
- TIDAK ADA harga, TIDAK ADA tanggal, TIDAK ADA jumlah lesson — semuanya tidak tercatat dan tidak dikarang.

### 7.5 Instructor block (REKONSTRUKSI — dari generation prompt Tole)
- Kredit terverifikasi (bagian dari kalimat galeri): "Course by Gil Huybrecht"
- Heading (rekonstruksi Tole): "Instructor" (label dari tautan nav; heading persis tidak tercatat).
- Bio: generation prompt Tole meminta "a short bio placeholder and portrait space" dan MELARANG mengarang fakta biografis ("do not invent biographical facts"). Di replika: hanya nama "Gil Huybrecht" + penanda "[Instructor bio not recorded — no biographical facts verified; portrait not available]". TIDAK ADA bio karangan, TIDAK ADA foto (tidak ada foto yang tersedia/diizinkan).
- Ruang portrait: ditampilkan sebagai kotak penanda kosong berlabel, bukan foto.

### 7.6 Enrolment CTA (REKONSTRUKSI — dari generation prompt Tole)
- Satu baris pengulangan janji hero (rekonstruksi Tole): kalimat galeri terverifikasi dipakai ulang verbatim sebagai baris pengulangan — karena itu satu-satunya copy yang tersedia.
- Satu tombol enrolment ("Enrol"). TIDAK ADA harga — generation prompt Tole sendiri melarang mengarang harga.

### 7.7 Footer (REKONSTRUKSI — dari generation prompt Tole)
- Wordmark "Forma Studio Lab".
- Copyright: generation prompt Tole meminta "simple footer with the wordmark 'Forma Studio Lab' and copyright" TETAPI TIDAK MENYEDIAKAN TEKS COPYRIGHT. Di replika: wordmark + penanda "[Copyright text not recorded — not verified live]". Tahun dan teks hak cipta TIDAK dikarang.
- Tautan footer lain, alamat, email, sosial media: TIDAK tercatat — tidak dibangun.
- Catatan replika (bukan bagian situs asli): satu baris anotasi berlabel jelas di bawah footer yang menyatakan halaman ini dibangun hanya dari deskripsi galeri dan situs live tidak terverifikasi — lihat section 12 dan laporan verifikasi. Baris ini SENGAJA ditambahkan sebagai penanda kejujuran dan ditandai sebagai BUKAN bagian dari situs asli.

## 8. KOMPONEN & INTERAKSI
- Tautan nav anchor (Course, Curriculum, Instructor, Enrol) — rekonstruksi Tole; perilaku scroll halus antar-section adalah teknik build, bukan perilaku teramati.
- Tombol enrolment ("Enrol") — rekonstruksi Tole; TIDAK ADA alur enrolment/pricing yang terverifikasi, jadi tombol tidak mengarah ke alur apa pun (href "#", tanpa form, tanpa checkout). TIDAK ADA form, TIDAK ADA keranjang, TIDAK ADA checkout.
- Daftar lima skill — statis, semua item tampil sekaligus (bukan accordion; tidak ada perilaku accordion yang teramati maupun diminta).
- Daftar curriculum — tidak ada baris lesson yang dibangun, jadi tidak ada interaksi hover baris.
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
- Fluid type (clamp-based) dipakai agar headline oversized tidak overflow di layar kecil — teknik build dari bagian "ROBUSTNESS" generation prompt Tole; ini teknik ketahanan layout, bukan perubahan visual yang teramati.
- State komponen (kosong/loading/error/hover/aktif): TIDAK tercatat — tidak ada yang teramati.
- Loader/preloader: TIDAK tercatat — situs tidak pernah dimuat; jangan asumsikan ada/tidak ada.
## 9. ALUR (jika ada)
- TIDAK ADA alur yang terverifikasi. Alur yang diharapkan menurut audit Tole (REKONSTRUKSI, bukan fakta): hero promise → what you will learn → course format/lessons → instructor → enrolment CTA. Alur ini TIDAK dibangun sebagai alur berfungsi — hanya urutan section statis.
- TIDAK ADA form, TIDAK ADA enrolment flow, TIDAK ADA pricing, TIDAK ADA transaksi yang bisa diselesaikan.

## 10. RESPONSIF
- TIDAK ADA viewport live yang diamati di ukuran mana pun (desktop, tablet, maupun mobile).
- Build memakai fluid type (clamp) + satu kolom yang menyempit di layar kecil sebagai fallback responsif dasar — ini ASUMSI BUILD, bukan hasil observasi. Layout tablet/mobile BELUM TERVERIFIKASI.
- Generation prompt Tole mensyaratkan headline tidak overflow/clip di layar kecil — build memenuhi syarat ketahanan itu, bukan meniru layout mobile asli (yang tidak diketahui).

## 11. YANG TIDAK ADA
- TIDAK ADA harga di mana pun (tidak tercatat; generation prompt Tole sendiri melarang mengarang harga).
- TIDAK ADA jumlah lesson, format kursus, atau durasi (tidak tercatat).
- TIDAK ADA deskripsi satu baris per skill (diminta generation prompt Tole tapi isinya tidak tersedia — tidak dikarang).
- TIDAK ADA judul lesson (tidak tercatat — tidak dikarang).
- TIDAK ADA bio instruktur dan TIDAK ADA foto/portrait (tidak tercatat — tidak dikarang).
- TIDAK ADA teks copyright (tidak tercatat — tidak dikarang).
- TIDAK ADA video, audio, peta, 3D, atau embed (tidak ada yang terverifikasi).
- TIDAK ADA form, kolom pencarian, keranjang, checkout, popup, modal, banner cookie, newsletter (tidak ada yang terverifikasi; tidak ditambahkan).
- TIDAK ADA animasi entrance/stagger/hover (instruksi generation prompt Tole, bukan observasi — sengaja tidak dibangun; aturan Moy menang).
- TIDAK ADA loader (tidak terverifikasi apakah ada).
- TIDAK ADA pengalih bahasa atau toggle gelap/terang (tidak ada yang terverifikasi).
- Satu-satunya penanda yang DITAMBAHKAN adalah penanda "[…not recorded / not verified…]" di dalam section dan satu baris anotasi replika di bawah footer — keduanya berlabel jelas sebagai penanda kerja replika, BUKAN bagian situs asli.

## 12. YANG BELUM PASTI
- Revisi 23 Nov 2026 (observasi live Chrome Jo): situs TERMUAT — bukan lagi halaman error Netlify paused/kosong — tetapi lambat (~5 detik putih kosong tanpa teks preloader, sehingga bisa tampak mati/paused pada pengecekan cepat). Harga ditampilkan sebagai tombol "Join waitlist" (€99/bulan selama 5 bulan, €399 Course, €1299 Course Pro), bukan enrolmen langsung. Catatan "paused" lama di bawah ini SUDAH TIDAK BERLAKU sebagai kondisi situs saat ini; seluruh rekonstruksi di spesifikasi ini tetap harus diganti dengan fakta observasi live, dan replika (build) belum diperbarui.
- KRITIS — SELURUH SITUS TIDAK TERVERIFIKASI LIVE: Fase 0 (22 Nov 2026) hanya mendapat halaman error Netlify "Site not available — This site has been paused as it reached its usage limits. Visit your Netlify dashboard for more details." (dikonfirmasi lewat reload). Fetch Tole gagal HTTP 429. TIDAK ADA jenis situs, peta situs, section, warna, font, atau copy apa pun yang pernah diamati live. Replika ini TIDAK BISA dinyatakan final tanpa observasi live ulang setelah situs kembali online. Cek ulang https://formastudiolab.example dari browser live sebelum memakai replika ini sebagai referensi faktual.
- JENIS SITUS: tidak dapat ditentukan. Deskripsi galeri menyebut "Course — typography-driven web design", tapi itu deskripsi galeri, bukan observasi live. JANGAN jadikan "course landing page" sebagai fakta terverifikasi.
- PETA SITUS: tidak diketahui — satu halaman vs banyak halaman tidak dapat ditentukan. Build satu halaman mengikuti rekonstruksi Tole; bila live site ternyata multi-page, arsitektur build ini salah.
- SUMBER SETIAP BAGIAN (label sumber — konflik Tole-vs-Fase 0: TIDAK ADA konflik isi, karena kedua sumber sepakat situs tidak bisa diamati; yang berbeda hanya penyebab kegagalan yang tercatat — 429 di fetch Tole vs halaman error Netlify di browser Fase 0 — keduanya konsisten dengan situs yang tidak bisa diakses):
  - TERVERIFIKASI (galeri Lapa Ninja, dibuka live 22 Nov 2026): kalimat "Master typography driven web layouts and become a more confident designer by learning editorial style web design to master grids, typography, artdirection, hierarchy, spacing and more. Course by Gil Huybrecht."; nama "Gil Huybrecht"; lima kata skill (grids, typography, artdirection, hierarchy, spacing); tanggal terbit galeri 2025-04-01 (Lapa Inspiration #13); tidak ada skor galeri yang dipublikasikan; tidak ada hex atau nama font yang dipublikasikan.
  - REKONSTRUKSI (generation prompt Tole, BUKAN observasi): top bar + label nav (Course, Curriculum, Instructor, Enrol) + tombol enrolment; heading "What you will master"; heading "Curriculum"; heading "Instructor"; section enrolment CTA; footer dengan wordmark + copyright; arah palet editorial (paper/ink/satu aksen); arah tipografi editorial sans-serif oversized; animasi word-by-word/stagger/hover (SENGAJA TIDAK DIBANGUN — lihat section 8).
  - TIDAK TERCATAT DI SUMBER MANA PUN (tidak dibangun, hanya penanda): deskripsi satu baris per skill; judul lesson; jumlah lesson; format/durasi kursus; harga; bio instruktur; foto/portrait; teks copyright; teks tombol enrolment persis; judul halaman (title tag); loader; perilaku header saat scroll; layout tablet/mobile.
- KONFLIK PEMBAGIAN KALIMAT HERO: generation prompt Tole membagi kalimat galeri menjadi headline + supporting line dan mengubah "by learning" menjadi "Learn". Build mengikuti kalimat penuh verbatim (sumber terverifikasi menang atas generation prompt).
- SEMUA NILAI HEX (§3) dan NAMA FONT: tidak ada yang terverifikasi — hex adalah perkiraan/arah desain dari audit Tole, dan build memakai tumpukan sans-serif sistem tanpa mengklaim nama font. Bila situs kembali online dan hex/font teridentifikasi, ganti.
- Lebar maksimum, padding sisi, jarak antar-section, radius sudut, penomoran 01–05 di section skill: pilihan build, bukan observasi.
- Perilaku mobile/tablet: belum terverifikasi.
- Halaman di balik login/paywall: tidak diketahui apakah ada.
- Konten dinamis: tidak ada live data yang teramati; tidak ada snapshot yang bisa diambil.
- Foto/gambar berhak cipta: tidak ada foto situs asli yang tersedia — replika tidak memakai gambar sama sekali (visual hero adalah tipografi itu sendiri, sesuai rekomendasi audit Tole). Tidak ada stand-in foto yang diperlukan.
- Perbandingan berdampingan LIVE (replika vs situs asli) TIDAK dilakukan pada pass ini — situs asli tidak bisa dibuka. Itu sisa pekerjaan utama.
