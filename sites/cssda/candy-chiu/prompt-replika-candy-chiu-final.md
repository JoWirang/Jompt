# PROMPT FINAL — REPLIKA Julian Weber Digital

Bangun ulang website Julian Weber Digital (https://julianweberdigital.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan perbaiki typo asli. Jangan ubah angka/harga/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Jangan ubah model interaksi. Foto/gambar berhak cipta diganti placeholder yang paling mirip dan dicatat di laporan beda. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf "USD" di build (tulis deskriptif bila perlu). Pita 3D yang berputar direplika dengan animasi CSS (rotasi berkelanjutan, durasi "tidak tercatat").

# SPESIFIKASI REPLIKA — Julian Weber Digital

- URL: https://julianweberdigital.example
- Jenis situs: portfolio (Julian Weber Digital / Julian Weber Digital Pak Ki — multidisciplinary designer dan front-end developer)
- Tanggal observasi: 26 Nov 2026
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Julian Weber Digital
- URL: https://julianweberdigital.example
- Jenis situs: portfolio (Julian Weber Digital / Julian Weber Digital Pak Ki — multidisciplinary designer dan front-end developer)
- Tanggal observasi: 26 Nov 2026
- Judul halaman: "julianweberdigital.example"

## §2. PETA SITUS

Situs BANYAK HALAMAN: homepage + /project-index + /info + /contact live; halaman 404 server polos untuk /pricing, /about, /blog, /careers.

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage | / | — |
| Project Index | /project-index | Nav "projects" |
| Info (About) | /info | Nav "about" (link nav "about" mengarah ke "info") |
| Contact | /contact | Nav "contact" |
| Pricing | /pricing | Diketik langsung — 404 (heading "404 Not Found", teks "The requested URL was not found on this server.", tanpa tombol; halaman server polos tanpa navigasi situs) |
| About | /about | Diketik langsung — 404; padanan live terdekat: /info |
| Blog | /blog | Diketik langsung — 404; tidak ditemukan padanan live |
| Careers | /careers | Diketik langsung — 404; tidak ditemukan padanan live |

Catatan peta situs:

- Tidak ada sign-in di situs dan tidak ada yang dicoba.
- Semua 404 adalah halaman server polos, tanpa navigasi situs atau tombol.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Oranye | #FF7A00 | Latar homepage |
| Hitam | #111111 | Pita 3D, teks |
| Putih | #FFFFFF | Pita 3D, teks |
| Abu-abu | #6B7280 | Teks sekunder |

## §4. TIPOGRAFI

- Font sans-serif tebal untuk teks pita dan heading (teramati).
- Tidak ada tag H1 yang ditampilkan di konten halaman homepage.
- Berat font persis tidak terverifikasi — perkiraan visual, bukan nilai stylesheet.

## §5. LAYOUT UMUM

- Homepage satu viewport: header (kiri atas "Multidisciplinary Design" / "Front-End Development"; kanan atas "projects" "about" "contact"; tepi kanan vertikal "info[at]julianweberdigital.example"), visual pusat pita 3D hitam-putih besar di background oranye, footer (kiri bawah "©2018 julianweberdigital.example"; kanan bawah "behance" "facebook" "instagram").
- Scrolling homepage tidak menampilkan konten tambahan.

## §6. URUTAN SECTION PER HALAMAN

Homepage (https://julianweberdigital.example):

1. Header — kiri atas "Multidisciplinary Design" / "Front-End Development"; kanan atas "projects" "about" "contact"; tepi kanan, vertikal: "info[at]julianweberdigital.example".
2. Visual pusat — pita 3D hitam-putih besar di background oranye, mengulang "julianweberdigital.example" dan "SELECTED-PROJECT". Tidak ada tombol hero, tidak ada subtext, dan tidak ada section lebih lanjut.
3. Footer — kiri bawah "©2018 julianweberdigital.example"; kanan bawah "behance" "facebook" "instagram".

Project Index (/project-index): tidak ada H1/subtext teks; pita berbunyi "SELECTED-PROJECTS"; kolase tumpang tindih link proyek berupa gambar saja: "juven-marketing", "juven-deals", "BetaMatters", "MAKKAIHANG", "juven-admin", "juven-flyer", "ragslife". Thumbnail yang terlihat termasuk "GROW & AUTOMATE YOUR COMMUNITY", "MATTERS", "Membership management ecosystem", "We are a startup based in Hong Kong focused on tech development." dan "juven.co". ("Free 14-day trial" hanya muncul di dalam gambar thumbnail proyek Juven, bukan sebagai pricing situs.)

Info (/info): "Julian Weber Digital Pak Ki, Julian Weber Digital is a Multidisciplinary Designer and Front-End Developer. She graduated from Hong Kong Design Institute with Distinction." Heading "PRESS", "MAJOR ACHIEVEMENT"; item termasuk "2018 – Asia Pacific Design (APD, China)", "2018 – Special Kudos in CSSDesignAwards (julianweberdigital.example)", "2018 – Best UI Design, Best UX Design, Best Innovation in CSSDesignAwards (julianweberdigital.example)", "2018 – Site of the Day in MindSparkle Mag", "2016 – Chinese Characters Design Biennale, Taiwan", "2014 – International Poster Triennial".

Contact (/contact): heading "CONTACT", "MAIL: INFO [AT] julianweberdigital.example", pita mengulang "INFORMATION"; tidak ada form.

## §7. PER SECTION

- Pita 3D: pita hitam-putih besar yang berputar berkelanjutan di homepage ("julianweberdigital.example" / "SELECTED-PROJECT"), /project-index ("SELECTED-PROJECTS"), /info, dan /contact ("INFORMATION"); posisi/sudutnya berbeda antar screenshot berurutan.
- Harga: tidak ada. Tidak ada harga, plan, atau mata uang yang terlihat di mana pun di situs live. Satu-satunya angka/tahun adalah "©2018".
- Loader: tidak ada. Tidak ada loader/preloader yang terlihat di load awal atau di kedua reload homepage; homepage oranye langsung muncul. Di /project-index, dua gambar sempat tampil sebagai pending/tidak tersedia sebelum memuat.
- Video: tidak ada. Tidak ada elemen video atau video embedded yang terlihat di homepage, /project-index, /info, atau /contact.
- Cookie banner / pop-up / modal / form: tidak ada. Tidak ada cookie banner, pop-up, modal, atau form yang muncul di halaman mana pun yang dikunjungi, dan tidak ada kontrol consent yang diklik. Tidak ada form di /contact (hanya email).

## §8. KOMPONEN & INTERAKSI

- Pita 3D berputar berkelanjutan (satu-satunya gerakan yang benar-benar terlihat bergerak).
- Tidak ada carousel, counter, efek typing, fade, atau animasi scroll yang teramati; scrolling homepage tidak menghasilkan perubahan.
- Tidak ada form, modal, atau cookie banner.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Pita 3D berputar berkelanjutan di homepage | Otomatis saat halaman terlihat | Pita 3D hitam-putih besar di background oranye mengulang "julianweberdigital.example" dan "SELECTED-PROJECT"; posisi/sudutnya berbeda antar screenshot berurutan | 30s linear infinite (three-dimensions-circle, .main-visual-two ul, CSS) | V |
| 2 | Pita 3D berputar di /project-index | Otomatis saat halaman terlihat | Pita berbunyi "SELECTED-PROJECTS"; posisi/sudut berbeda antar screenshot | tidak tercatat | V |
| 3 | Pita 3D berputar di /info dan /contact | Otomatis saat halaman terlihat | Pita di /info dan /contact ("INFORMATION") berputar berkelanjutan | tidak tercatat | V |
| 4 | Gambar /project-index sempat tampil pending sebelum memuat | Page load | Dua gambar sempat tampil sebagai pending/tidak tersedia sebelum memuat | tidak tercatat | V |
| 5 | Halaman proyek individual (7 proyek) | Klik proyek | Halaman proyek individual (juven-marketing, juven-deals, BetaMatters, MAKKAIHANG, juven-admin, juven-flyer, ragslife) tidak dibuka | tidak tercatat | B |
| 6 | Link footer "behance" / "facebook" / "instagram" | Klik link | Link footer tidak diklik/diuji | tidak tercatat | B |
| 7 | Efek hover | Hover | Efek hover tidak diuji | tidak tercatat | B |
| 8 | Alur pencarian / menu / sign-in / pembelian | Klik | Tidak ada alur yang terlihat; tidak diuji | tidak tercatat | B |
| 9 | Periode rotasi persis pita 3D | Otomatis | Periode rotasi persis tidak di-timing | 30s linear infinite di homepage (.main-visual-two); varian lain 60s (.main-visual-three) dan 100s (.main-visual) — penugasan halamannya belum terverifikasi | B |
| 10 | Daftar "PRESS" /info di bawah fold | Scroll | Daftar "PRESS" hanya sebagian terbaca di tampilan yang di-scroll | tidak tercatat | B |
| 11 | Loader / preloader muncul | Page load | TIDAK ADA loader — load awal dan kedua reload langsung menampilkan homepage oranye | tidak tercatat | X |
| 12 | Video muncul | Page load / scroll | TIDAK ADA video di homepage, /project-index, /info, atau /contact | tidak tercatat | X |
| 13 | Carousel bergerak | Otomatis / klik | TIDAK ADA carousel yang teramati | tidak tercatat | X |
| 14 | Counter animasi | Scroll | TIDAK ADA animasi counter yang teramati | tidak tercatat | X |
| 15 | Efek typing | Page load | TIDAK ADA efek typing yang teramati | tidak tercatat | X |
| 16 | Fade ber-timing | Page load / scroll | TIDAK ADA fade ber-timing yang teramati | tidak tercatat | X |
| 17 | Animasi scroll | Scroll | TIDAK ADA animasi scroll — scrolling homepage tidak menghasilkan perubahan | tidak tercatat | X |
| 18 | Cookie banner / pop-up / modal / form muncul | Page load | TIDAK ADA cookie banner, pop-up, modal, atau form di halaman mana pun yang dikunjungi | tidak tercatat | X |

Documented: 4 movement(s). Not observed: 14 movement(s).

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://julianweberdigital.example — dicek terminal 27 Nov 2026, homepage 6.632 byte, CSS 3 file, total 189.574 karakter (bootstrap.min.css 114.011; candy-main.css 42.686; jquery-ui.css 32.877); 0 blok `<style>` inline.
- Font: 'Space Mono', monospace (Google Fonts); Verdana/Arial (jQuery UI). Tidak ada woff2 di HTML mentah.
- Warna token: oranye #dc3f00 (latar .home-wrapper), #000000, #FFFFFF, #d1d1d1.
- Prompt box / elemen utama: H1 TIDAK ADA di HTML mentah (konsisten dengan observasi); pita 3D homepage memakai class .main-visual-two; font-size pita 6vw; tombol raksasa a.btn-infomation font-size 30vw.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  | Pita 3D homepage .main-visual-two ul (three-dimensions-circle) | 30s linear infinite | linear | candy-main.css |
  | Pita 3D varian .main-visual ul (three-dimensions-circle) | 100s linear infinite | linear | candy-main.css |
  | Pita 3D varian .main-visual-three ul (three-dimensions-circle1) | 60s linear infinite | linear | candy-main.css |
  | Tombol info a.btn-infomation (hover, bottom) | 0.2s | ease-in | candy-main.css |
  | Thumbnail .img-thumbnail / .thumbnail | 0.2s | ease-in-out | bootstrap.min.css |
  | Progress-bar-stripes | 2s linear infinite | linear | bootstrap.min.css |
- Layout & mobile: breakpoint min-width 768/992/1200px, max-width 767px (Bootstrap); radius tersering 4px / 6px / 3px; font-size tersering 12px / 14px / 18px; tidak ada prefers-reduced-motion.
- Yang BELUM TERAMATI: penugasan varian pita 100s dan 60s ke halaman /project-index, /info, /contact (hanya homepage .main-visual-two yang terverifikasi dari HTML mentah); durasi gambar pending di /project-index; efek hover (a.btn-infomation tidak ada di homepage); durasi video (tidak ada `<video>`).

## §9. ALUR

- Melihat proyek: klik "projects" → /project-index/ → klik proyek (tidak dibuka).
- Menghubungi: klik "contact" → /contact/ → email "INFO [AT] julianweberdigital.example" (tidak ada form).
- Membaca profil: klik "about" → /info/ → baca PRESS / MAJOR ACHIEVEMENT.

## §10. RESPONSIF

- Hanya diamati di desktop. Layout mobile/tablet tidak terverifikasi.

## §11. YANG TIDAK ADA

- Tidak ada tag H1 di konten homepage; tidak ada tombol hero, subtext, atau section tambahan di homepage; tidak ada halaman pricing, about, blog, atau careers live (semua 404 server polos); tidak ada harga/plan/mata uang; tidak ada loader; tidak ada video; tidak ada cookie banner, pop-up, modal, atau form; tidak ada carousel, counter, efek typing, fade, atau animasi scroll.

## §12. YANG BELUM PASTI

- Halaman proyek individual (juven-marketing, juven-deals, BetaMatters, MAKKAIHANG, juven-admin, juven-flyer, ragslife); link footer behance, facebook, instagram; efek hover; alur pencarian, menu, sign-in, atau pembelian apa pun (tidak ada yang terlihat); dan periode rotasi persis pita tidak diklik/dibuka/diuji.
- Daftar "PRESS" /info di bawah fold hanya sebagian terbaca di tampilan yang di-scroll.
- Durasi animasi "tidak tercatat" (periode rotasi pita tidak di-timing).
- Tampilan mobile/responsive tidak terverifikasi.
