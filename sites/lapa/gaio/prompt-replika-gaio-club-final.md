# Prompt Final Replika 1:1 — Clearway 42

- **URL:** https://clearway42.example
- **JENIS SITUS:** Restoran, kabaret & klub (Saint-Tropez, Prancis)
- **Tanggal observasi:** 29 Nov 2026 ~12:52 Makkah (tugas browser 12:36–12:52, cloud Env 1; homepage dimuat 2×, scroll penuh, halaman kedua dibuka, hover 2×, reload akhir 1×)
- **Sumber:** laporan inspeksi batch-129-dps-lapa (laporan-inspeksi-batch-129-dps.md) + replika-gaio-club-spesifikasi.md
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan di luar section INSPEKSI TERMINAL (described, no hex published).

# PERAN

Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, dan membangun ulang website agar sama persis 1:1 dengan aslinya.

# TUJUAN

Bangun ulang website Clearway 42 (https://clearway42.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Bangun HANYA dari spesifikasi di bawah ini. Jangan membuka situs asli lagi untuk "menambah-nambah" di luar spesifikasi.

# ATURAN DASAR

1. SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil, jangan ubah tanda baca.
2. JANGAN PERBAIKI TYPO/EJAAN ASLI.
3. JANGAN UBAH ANGKA, HARGA, TANGGAL. Angka dan harga disalin persis seperti di spesifikasi.
4. JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau hiasan lain yang tidak ada di spesifikasi.
5. JANGAN UBAH MODEL INTERAKSI. Yang BELUM terverifikasi jangan ditebak; yang Terverifikasi dibangun seperti teramati.
6. JANGAN UBAH ARSITEKTUR HALAMAN. Halaman kedua eksternal tidak dibangun sebagai view internal; tautan yang bagian dari copy homepage tetap dipertahankan.
7. JANGAN PINDAH ELEMEN.
8. JANGAN UBAH BERAT FONT. Kalau aslinya medium, jangan dibuat extra-bold.
9. JANGAN BEKUKAN ANIMASI TRANSIEN. Animasi Terverifikasi harus berjalan terus.
10. JANGAN GANTI GAMBAR DENGAN SEMBARANGAN. Deskripsikan gambar asli sedetail mungkin; kalau harus memakai pengganti, catat itu sebagai perbedaan di laporan verifikasi.
11. JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
12. JANGAN PERNAH mengarang kode hex warna atau nama font. Warna dan font hanya deskripsi kata-kata di luar section INSPEKSI TERMINAL; kalau tidak terpublikasi tulis "described, no hex published".
13. Durasi/easing animasi HANYA kalau teramati atau terukur terminal dan Terverifikasi; kalau tidak, tulis "tidak tercatat" — jangan karang milidetik. Nilai terminal untuk baris BELUM hanya ada di section INSPEKSI TERMINAL dan TIDAK mengisi §8A.
14. Yang BELUM TERAMATI tetap BELUM TERAMATI — jangan diisi dengan tebakan. Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli, JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.
15. JANGAN BANGUN PRELOADER. Preloader "LOADING 0/100 → 100/100" tidak dibangun — loader, excluded.
16. JANGAN BANGUN HALAMAN KEDUA TERPISAH. Tidak ada halaman kedua — MENU membuka overlay cream full-screen; klik "RESTAURANT" menutup overlay dan scroll ke section Restaurant di halaman yang sama.
17. JANGAN BANGUN WIDGET "Reserve a table". Widget melayang kanan-bawah itu floating widget — teksnya hanya di §12.
18. Area Club memakai blok placeholder berlabel "[GAMBAR]" (frame miring besar kosong — gambar bergerak tidak ter-decode). Tiga foto About dan foto-foto Cabaret juga placeholder berlabel.
19. Marquee "THE PLACE TO BE * Clearway 42 ST-TROPEZ * THE PL…" dan teks "MAIN COUR…" / "Oysters Gillardeau n°3, Osetra Caviar & Ponzu 15 / pie…" dibiarkan terpotong apa adanya — jangan dilengkapi.
20. Stand-in yang DIDISCLOSE di §11 (bukan nilai terukur — §8A tetap "tidak tercatat"): roll huruf overlay menu 0,6 detik (stagger 0,03); kartu menu membesar 0,5 detik.

# SPESIFIKASI

# Spesifikasi Replika 1:1 — Clearway 42

- **URL:** https://clearway42.example
- **JENIS SITUS:** Restoran, kabaret & klub (Saint-Tropez, Prancis)
- **Tanggal observasi:** 29 Nov 2026 ~12:52 Makkah (tugas browser 12:36–12:52, cloud Env 1; homepage dimuat 2×, scroll penuh, hover 2×, halaman kedua dibuka, reload akhir 1×)
- **Sumber:** laporan inspeksi batch-129-dps-lapa (laporan-inspeksi-batch-129-dps.md)
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan di luar section INSPEKSI TERMINAL (described, no hex published).

## 1. IDENTITAS

- Nama situs: Clearway 42
- URL: https://clearway42.example
- Jenis situs: Restoran, kabaret & klub (Saint-Tropez, Prancis)
- Tanggal observasi: 29 Nov 2026

## 2. PETA SITUS

- Satu halaman (homepage) + overlay menu full-screen (bukan halaman terpisah).
- Halaman utama: homepage (https://clearway42.example)
- Tidak ada halaman kedua terpisah: klik "MENU" membuka overlay cream full-screen ("ABOUT" / "RESTAURANT" / "CABARET" / "CLUB", "CLOSE" di kanan atas); klik "RESTAURANT" menutup overlay dan scroll ke section Restaurant di halaman yang sama — alamat tetap https://clearway42.example (lihat §11).

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Background: hitam pekat di hampir seluruh halaman.
- Teks: huruf krem putih gading.
- Pita pola kunci Yunani (Greek-key) krem berulang di bawah hero.
- Pil "Reserve a table" melayang: cokelat keemasan.
- Nama-nama line-up: sebagian berwarna pink, ungu, hijau, atau biru di atas daftar putih.
- Overlay menu: latar krem.
- Tidak ada warna lain yang terpublikasi.

## 4. TIPOGRAFI

(described, no font names published)

- Judul-judul: huruf display sangat besar, kontras tinggi, campuran goresan tebal dan tipis.
- Body dan navigasi: huruf kecil, polos, berat rata, huruf kapital.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Header atas: tautan Instagram kiri, wordmark di tengah, "BOOK A TABLE" dan "MENU" kanan.
- Hero full-screen dengan motif sunburst besar.
- Section berurutan: About Us (tiga foto kecil) → marquee → Restaurant (tiga kartu menu bertumpuk) → Cabaret (daftar artis bernomor + foto miring) → Club (frame miring besar) → "LINE UP 2025" (daftar nama) → footer.
- Widget "Reserve a table" melayang di kanan bawah di semua view — TIDAK dibangun (lihat §12).
- Radius sudut, lebar maksimum, dan padding sisi: tidak tercatat di laporan (tidak diukur).

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://clearway42.example)
1. Header (tautan Instagram, wordmark tengah, Book a table, Menu)
2. Hero (motif sunburst, "SAINT-TROPEZ — FRANCE", "ENJOY AN UNFORGETTABLE FOOD & SERVICE", "RESTAURANT, CABARET & CLUB")
3. About Us (tiga foto kecil + paragraf)
4. Marquee ("THE PLACE TO BE * Clearway 42 ST-TROPEZ * THE PL…")
5. Restaurant (tiga kartu menu bertumpuk)
6. Cabaret (daftar artis bernomor + foto miring)
7. Club (frame miring besar kosong)
8. "LINE UP 2025" (daftar nama)
9. Footer (navigasi, jam buka, kontak, alamat)

### Overlay menu (bukan halaman terpisah)
1. Overlay cream full-screen: "ABOUT" / "RESTAURANT" / "CABARET" / "CLUB", "CLOSE" kanan atas.

## 7. PER SECTION

### 7.1 Header
- Teks verbatim: "JOIN US ON INSTAGRAM" | "Clearway 42" | "BOOK A TABLE" | "MENU".

### 7.2 Hero
- Teks verbatim: "SAINT-TROPEZ — FRANCE" / "ENJOY AN UNFORGETTABLE FOOD & SERVICE" / "RESTAURANT, CABARET & CLUB".
- Motif sunburst besar di latar hero.
- Pita pola kunci Yunani (Greek-key) krem berulang di bawah hero.

### 7.3 About Us
- Judul verbatim: "ABOUT US".
- Paragraf verbatim: "A culinary journey brings you from Tokyo to Lima. Clearway 42 makes you discover the Nikkei cuisine, the fusion between Japanese cuisine and Peruvian gastronomy. The chef combines natural, fresh and delicious flavors using the strength of aromatic ingredients. From refreshing to spicy, tastes and textures take you on a unique culinary experience."
- Tiga foto kecil di section ini: gambar asli tidak disalin — replika memakai blok placeholder berlabel "[GAMBAR]".

### 7.4 Marquee
- Teks verbatim (terpotong di tepi kanan screenshot): "THE PLACE TO BE * Clearway 42 ST-TROPEZ * THE PL…"
- Fragmen dibiarkan apa adanya; jangan dilengkapi.

### 7.5 Restaurant
- Judul verbatim: "RESTAURANT".
- Paragraf verbatim: "Discover our exquisite menu, crafted with the finest ingredients and prepared with the care and precision of fine dining."
- Teks verbatim: "(CLICK TO EXPAND)".
- Kartu tertutup (seperti pertama terlihat): "STARTERS" / "MAIN COUR…" / "COCKTAILS".
- Isi menu yang terbuka (daftar hidangan yang terlihat saat kartu terbuka, verbatim):
  - "Tuna Tartare with Yuzu Ponzu 46"
  - "Crispy Prawns with Sweet Chili & Mango 30"
  - "Wagyu Beef Carpaccio with Black Truffle & Parmesan 35"
  - "Oysters Gillardeau n°3, Osetra Caviar & Ponzu 15 / pie…"
  - "Fried Chicken with Coriander & Garlic Sauce 21"
  - "Wagyu Gyoza with Ponzu & Chili Oil 32"
  - "Chicken Gyoza with Ponzu & Chili Oil 24"
  - "Salmon Tiradito with Passion Fruit & Jalapeño 30"
  - "Yellowtail Tiradito with Yuzu & Avocado 33"
  - "The Clearway 42 Spritz"
  - "La Vie en Rose"
  - "Mojito Passion"
  - "Wagyu Beef with Truffle Sauce & Seasonal Vegetables 108"
  - "Lamb Cutlets with Sake & Miso Glaze 62"
  - "Grilled Salmon with Teriyaki Glaze 42"
  - "Tuna Tataki with Ponzu & Sesame 42"
  - "Black Cod Miso 58"
- Harga disalin persis seperti di atas; jangan diubah.

### 7.6 Cabaret
- Daftar verbatim:
  - "(01) CABARET ROUGE"
  - "(02) SYDNEY FERRIER"
  - "(03) SAMANTHA CLARK"
  - "(04) FRED ONLY"
  - "(05) MILAN SEGUIN"
  - "(06) MAT FELLOUS"
- Foto-foto miring di section ini: gambar asli tidak disalin — replika memakai blok placeholder berlabel "[GAMBAR]".

### 7.7 Club
- Area Club: frame miring besar kosong (gambar bergeraknya tidak ter-decode di screenshot) — replika memakai blok placeholder berlabel "[GAMBAR]" (lihat §11).

### 7.8 LINE UP 2025
- Judul verbatim: "LINE UP 2025".
- Nama-nama verbatim (yang terlihat di screenshot; sebagian berwarna pink, ungu, hijau, atau biru di atas daftar putih):
  - "aaron hyper", "adam trigger", "adrien priami", "amour propre", "ange palmer", "baron", "bhd", "casa mata", "demaya", "deron", "dj cruz", "enzo siffredi", "eran hersh", "faul & wad", "fdvm", "flo dosh", "franc fala", "garla", "gminaa", "grossomoddo", "jack bratset", "jim leblanc", "john noseda", "kitty amor", "konvex", "l'amorosso", "lazare", "marc gonen", "mat fellous", "mattu", "max menaged", "melittah", "melbundo", "meloko", "messina", "milan seguin", "nickï dray", "nicolas monier", "nino & mo-shi", "nsha", "omawav", "raphaël palacci", "rawdolff", "rockin moroccin", "roibo", "roman cleiss", "selim sivade", "sib", "soubeiran", "spielmann", "stevie", "tony alones", "twins", "utli", "viktor verhulst", "vito", "yomidenzel", "yoni"
- Warna tiap nama tidak ditetapkan satu per satu (laporan hanya mencatat sebagian berwarna pink/ungu/hijau/biru); replika mewarnai sebagian nama dengan warna-warna itu tanpa mengklaim pemetaan persis per nama.

### 7.9 Footer
- Teks verbatim: "Clearway 42" / "The spirit of Saint-Tropez between flavors and thrills." / "Press" / "Join our team" / "Navigation" / "About" / "Restaurant" / "Cabaret" / "Club" / "Facebook" / "Instagram" / "LinkedIn" / "Do we sleep ?" / "Monday-Sunday" / "9pm to 5am" / "Contact us" / "+33 4 94 97 89 98" / "hello@clearway42.example" / "Visit us" / "4 Rue du 11 Novembre 1918," / "83990 Saint-Tropez" / "© Clearway 42 2026" / "All rights reserved" / "Design and Dev" / "ALZ Studio" / "&" / "Amine Z".

### 7.10 Overlay menu
- Teks verbatim: "ABOUT" / "RESTAURANT" / "CABARET" / "CLUB", "CLOSE" di kanan atas.
- Latar overlay: krem, full-screen.
- Klik "RESTAURANT" menutup overlay dan scroll ke section Restaurant di halaman yang sama.

## 8. KOMPONEN & INTERAKSI

- Klik "MENU": overlay cream full-screen terbuka; huruf-huruf judul overlay roll/distort masuk ke tempatnya (§8A r1 Terverifikasi).
- Hover kartu menu (Starters / Main Course / Cocktails): kartu membesar dari tile kecil bertumpuk menjadi menu besar terbuka yang menampilkan daftar hidangan (§8A r2 Terverifikasi).
- Hover tautan header ("BOOK A TABLE", "MENU", "JOIN US ON INSTAGRAM"): underline muncul; tidak ada gerakan yang terlihat (§8A r4 BELUM).
- Scroll: marquee diduga bergeser menyamping; tidak ada dua posisi yang tertangkap (§8A r5 BELUM).
- Scroll: judul section dan foto diduga fade/slide-in; tidak ada dua state berbeda yang tertangkap (§8A r6 BELUM).
- Preloader "LOADING 0/100 → 100/100" terlihat di setiap load — TIDAK dibangun (loader, excluded; §8A r3 BELUM).
- Widget "Reserve a table" melayang kanan-bawah — TIDAK dibangun (lihat §12).
- Tidak ada banner cookie yang terlihat di situs ini; tidak ada yang diklik untuk cookie.

### 8A. Tabel per-animasi

| No | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Klik "MENU" | Judul overlay menu | Huruf roll/distort masuk ke tempatnya — tertangkap mid-animasi dengan huruf meregang/rusak di satu screenshot dan bersih di screenshot berikut | Terverifikasi | tidak tercatat | Dua state tertangkap (mid-animasi vs bersih); nilai durasi tidak diisi — kandidat terminal bertentangan, lihat INSPEKSI TERMINAL |
| 2 | Hover kartu menu (Starters / Main Course / Cocktails) | Kartu menu Restaurant | Kartu membesar dari tile kecil bertumpuk menjadi menu besar terbuka yang menampilkan daftar hidangan — state kecil di satu screenshot, state besar terbuka di screenshot berikut, tidak berubah di hover kedua | Terverifikasi | tidak tercatat | Dua state tertangkap; tidak ada nilai durasi terukur dari terminal |
| 3 | Load halaman | Preloader counter "LOADING 0/100 → 100/100" | Angka menghitung naik | BELUM (loader/preloader, excluded) | tidak tercatat | Loader, excluded — tidak dibangun |
| 4 | Hover tautan header ("BOOK A TABLE", "MENU", "JOIN US ON INSTAGRAM") | Tautan header | Underline muncul; tidak ada gerakan yang terlihat | BELUM | tidak tercatat | Underline muncul tanpa gerak |
| 5 | Scroll | Marquee "THE PLACE TO BE * Clearway 42 ST-TROPEZ …" | Diduga marquee bergeser menyamping; tidak ada dua posisi yang tertangkap | BELUM | tidak tercatat | Tidak ada dua posisi tertangkap |
| 6 | Scroll | Judul section dan foto | Diduga fade/slide-in saat scroll; tidak ada dua state berbeda yang tertangkap | BELUM | tidak tercatat | Tidak ada dua state tertangkap |

Terdokumentasi: 2 gerakan Terverifikasi. Belum teramati: 4 gerakan/elemen.

## 9. ALUR

1. Load homepage → hero sunburst + "SAINT-TROPEZ — FRANCE" + "ENJOY AN UNFORGETTABLE FOOD & SERVICE" + "RESTAURANT, CABARET & CLUB" (preloader TIDAK dibangun).
2. Scroll homepage → About Us → marquee → Restaurant → Cabaret → Club → "LINE UP 2025" → footer.
3. Klik "MENU" → overlay cream full-screen (ABOUT / RESTAURANT / CABARET / CLUB).
4. Klik "RESTAURANT" di overlay → overlay menutup, scroll ke section Restaurant di halaman yang sama (alamat tetap https://clearway42.example).
5. Hover kartu menu → kartu membesar menampilkan daftar hidangan.

## 10. RESPONSIF

- Hanya ukuran desktop yang teramati. Tablet dan mobile: not verified.

## 11. YANG TIDAK ADA

- Preloader "LOADING 0/100 → 100/100" (terlihat di setiap load, di atas "Clearway 42" raksasa terpotong di latar hitam, lalu layar hitam beberapa detik sebelum hero muncul) TIDAK dibangun — loader, excluded.
- Tidak ada halaman kedua terpisah — MENU membuka overlay cream full-screen; klik RESTAURANT menutup overlay + scroll ke section (satu halaman).
- Widget "Reserve a table" melayang kanan-bawah TIDAK dibangun (floating widget — lihat §12).
- Area Club: frame miring besar kosong (gambar bergerak tidak ter-decode di screenshot) — replika memakai blok placeholder berlabel "[GAMBAR]".
- Marquee "THE PLACE TO BE * Clearway 42 ST-TROPEZ * THE PL…" terpotong di tepi kanan — fragmen dibiarkan apa adanya, jangan dilengkapi.
- Teks terpotong lain yang dibiarkan apa adanya: "MAIN COUR…" (kartu tertutup), "Oysters Gillardeau n°3, Osetra Caviar & Ponzu 15 / pie…".
- Pengelompokan hidangan ke kartu STARTERS / MAIN COURSE / COCKTAILS di replika mengikuti jenis hidangan; laporan observasi mencatat daftar hidangan sebagai isi gabungan kartu-kartu yang terbuka, tanpa menetapkan tiap hidangan ke satu kartu secara eksplisit.
- Stand-in di replika (nilai simulasi yang DIDISCLOSE — §8A tetap "tidak tercatat"):
  - §8A r1 — roll huruf overlay menu: 0,6 detik (stagger 0,03).
  - §8A r2 — kartu menu membesar: 0,5 detik.
- Nilai terminal lain untuk baris BELUM (marquee, underline header, fade scroll) TIDAK mengisi §8A dan TIDAK dipakai sebagai durasi animasi di replika — nilai lengkapnya hanya ada di section INSPEKSI TERMINAL.
- Tidak ada banner cookie / modal.

## 12. YANG BELUM PASTI

- Durasi / easing baris §8A r1–r6: tidak tercatat (kecuali stand-in §11 yang didisclose sebagai simulasi, bukan nilai terukur).
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan.
- Perilaku klik "BOOK A TABLE" dan "JOIN US ON INSTAGRAM": BELUM TERAMATI (tidak diklik).
- Perilaku klik item overlay "ABOUT", "CABARET", "CLUB": BELUM TERAMATI (hanya "RESTAURANT" yang diklik dan teramati menutup overlay + scroll ke section).
- Widget melayang "Reserve a table" (kanan bawah, di semua view): teksnya "Reserve a table" — floating widget, BUKAN dibangun sebagai elemen replika; tidak ada perilaku kliknya yang teramati.
- Warna persis tiap nama di "LINE UP 2025": laporan hanya mencatat sebagian berwarna pink/ungu/hijau/biru, tanpa pemetaan per nama.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://clearway42.example — dicek terminal 29 Nov 2026, homepage HTTP 200, 126.931 B, 1,17 detik (cocok cek silang parent: 200, 126.931 B, "Clearway 42" 12×).
- Stack: Nuxt. 1 file CSS: `/_nuxt/entry.DGhGhWwG.css` — 200, 38.385 B. JS entry `/_nuxt/DCgvn-1B.js` — 200, 466.299 B (GSAP + preset animasi teks).
- Font (@font-face di CSS): `sa` = Saans (Light 300 / Medium 500 / Bold 700, woff2); `be` = Bethany Elingston (Regular 400 + Italic 400); `mp` = MainPoint (Regular 400). Display font = `be` (Bethany Elingston), body = `sa` (Saans).
- Warna token: `#0b0b0b` (hitam, 23×), `#fff2da` (cream, 23×), `#fff`, `#f4e5c9` (cream logo preloader), `#584219` (cokelat garis menu), `#2782f9` / `#e727f9` / `#32dc46` / `#fa5f27` (aksen nama line-up: biru, pink, hijau, oranye). Variabel: `--text-color:#0b0b0b`, `--bg-color:#fff`.
- Breakpoint: 480px, 768px, 1024px (grid 12 kolom desktop → 8 → 4; margin 2.6rem → 1.6rem; gutter 1.6rem).
- Radius: praktis tidak ada — hanya `border-radius:50%` (2×, elemen lingkaran).
- Ukuran teks: H1/display `9.6rem` (hero/restaurant title), `7.6rem` (header-menu-text), `6.4rem` (marquee-text desktop), `5.2rem`/`4.6rem` (marquee tablet/mobile), body `1.4rem`/`1.8rem`.
- Durasi/easing terukur (CSS/JS):
  - Marquee: `--marquee-duration:20s` linear infinite (`marquee-left`/`marquee-right`, jarak `translate3d(var(--marquee-distance),0,0)`, `--marquee-distance:-33.333333333333336%`); ikon marquee `rotation` `--marquee-duration-icon:30s` linear infinite.
  - Keyframes: `marquee-left`, `marquee-right`, `rotation` (0 → 1turn), `rotateIt` (→ -1turn; dipakai `.footer-icon svg`, 50s linear infinite).
  - Header underline (hover): `transform .8s cubic-bezier(.19,1,.22,1)` (+ delay `.2s` pada `:after`); garis footer `.7s cubic-bezier(.19,1,.22,1)`.
  - Header/logo: `opacity/fill/color .4s cubic-bezier(.23,1,.32,1)` atau `.4s cubic-bezier(.25,.46,.45,.94)`.
  - Opacity generik: `.op-3` = `opacity .3s cubic-bezier(.45,0,.55,1)`; `.op-10` = `opacity 1s cubic-bezier(.45,0,.55,1)`; `.ho` = `opacity .3s cubic-bezier(.25,.46,.45,.94)`.
  - Scroll button: `all .8s cubic-bezier(.25,.46,.45,.94) .5s`; `stroke-dashoffset 1s cubic-bezier(.76,0,.24,1)` (border) / `.4s` (cercle).
  - Cabaret item: `opacity .4s cubic-bezier(.25,.46,.45,.94)`; line-up artist: `color 1.1s cubic-bezier(.19,1,.22,1)`.
  - GSAP preset roll teks (JS, `Km`): enter `{y:0, duration:.6, ease:"--o5", stagger:.03}`, leave `{y:"-110%", duration:.6, ease:"--o5", stagger:.01}`; preset kedua (`Wu`/`Fh`): enter `.6`, leave `.4`, ease sama. Ease `--o5` = `cubic-bezier(.22,1,.36,1)`.
  - Split-text entrance (JS): `in:1.4, out:.6, ease:"--o56" (= cubic-bezier(.16,1,.3,1)), each:.08, from:"random", delay:.1`.
  - Preloader (CSS saja): `.preloader-progress-line` `transform:scaleX(0)` tanpa transition di CSS; counter `0/100` ada di markup homepage (`preloader-numbers-current` = `0`, target `100`); durasi counter TIDAK ditemukan di JS entry utama (logika preloader ada di chunk Nuxt lain yang tidak diunduh — tidak dicari lebih jauh karena r3 berstatus BELUM/excluded).
  - Kartu menu restaurant (`.restaurant-menu-fig`): TIDAK ada `transition` di CSS (posisi statis `translateY(65%/73%/75%) rotate(-.2deg/-1.7deg/1.2deg)` per breakpoint; `.is-active` hanya menaikkan `z-index`); pembesaran kartu saat hover/klik digerakkan JS (chunk halaman, tidak diunduh) — tidak ada nilai durasi dari CSS.
- Pemetaan ke §8A:
  - r1 huruf overlay menu roll/distort (Terverifikasi) — **kandidat, DITOLAK sebagai fill**: preset roll GSAP `Km`: enter 0,6 detik, stagger 0,03, ease cubic-bezier(.22,1,.36,1); leave 0,6 detik, stagger 0,01. Preset generik (dipakai komponen roll-teks), nama elemen tidak tertulis di JS — belum bisa dipastikan ini persis huruf overlay menu. Alternatif kandidat: split-text entrance in 1,4 detik / out 0,6 detik, ease cubic-bezier(.16,1,.3,1), stagger 0,08 dari acak, delay 0,1 — kedua kandidat bertentangan, jadi §8A r1 tetap "tidak tercatat".
  - r2 kartu menu membesar (Terverifikasi) — **tidak ada nilai**: CSS `.restaurant-menu-fig` tanpa transition; durasi pembesaran tidak terukur dari file yang diunduh.
  - r3 preloader counter (BELUM, loader excluded) — **tidak ada nilai**: durasi counter tidak ditemukan di CSS/JS entry; tetap BELUM (excluded).
  - r4 hover underline header (BELUM) — **kandidat**: underline header `transform .8s cubic-bezier(.19,1,.22,1)` (delay .2s pada `:after`); garis footer `.7s` easing sama. Nilai ada, tapi observasi hanya melihat underline muncul tanpa gerak — tetap kandidat, bukan TERPETAKAN.
  - r5 marquee (BELUM) — **TERPETAKAN**: `--marquee-duration:20s` linear infinite (`marquee-left`/`marquee-right`); ikon marquee berputar 30 detik linear infinite. Nilai jelas cocok dengan elemen marquee "THE PLACE TO BE * Clearway 42 ST-TROPEZ …". Status BELUM parent tetap berlaku — mapping ini hanya menyediakan nilai; §8A r5 tetap "tidak tercatat".
  - r6 fade scroll (BELUM) — **kandidat**: opacity generik `.op-3` (0,3 detik) / `.op-10` (1 detik) / `.ho` (0,3 detik) ada di CSS, tapi tidak terikat ke elemen section heading/foto tertentu — belum bisa dipetakan ke baris ini secara pasti.
