# Prompt Replika 1:1 — Le Solstice Works 248 — https://solsticeworks248.example

Buat replika 1:1 situs di atas sebagai SATU file index.html mandiri (CSS dan JS inline, tanpa aset eksternal, tanpa gambar, tanpa preview). Ikuti spesifikasi di bawah ini persis.

ATURAN DASAR (tidak boleh dilanggar):
1. Teks disalin VERBATIM persis seperti di spesifikasi, termasuk typo, ejaan aneh, dan kata yang tersambung tanpa spasi. Jangan lengkapi teks yang terpotong.
2. Warna dideskripsikan dengan kata-kata saja. JANGAN karang kode hex warna dan JANGAN karang nama font. Di build, font-family hanya keluarga generik (sans-serif, serif, monospace).
3. Durasi animasi: pakai "tidak tercatat" kecuali spesifikasi mencatat durasi terukur. JANGAN karang angka durasi.
4. Banner cookie/persetujuan dan dialog pop-up TIDAK PERNAH direplika di build. Teksnya hanya ada di bagian 12 spesifikasi.
5. TANPA elemen audio di build. Video diganti placeholder berlabel tanpa pemutaran.
6. Tulis huruf kapital secara literal apa adanya; jangan pakai properti CSS yang mengubah kapitalisasi teks.
7. Teks yang hanya ada di data halaman (bagian 12) TIDAK masuk ke build.
8. Tabel per-animasi di bagian 8A harus direplika apa adanya; hanya animasi berstatus Terverifikasi yang diimplementasikan sebagai gerakan di build, sisanya tampil statis.

---

# Spesifikasi Replika 1:1 — Le Solstice Works 248 — https://solsticeworks248.example

Gabungan No. 480 (DPS #280, batch 56, SiteInspire). Diobservasi live 28 Nov 2026 (~02:28–02:35 +03, browser task, Env 1, desktop). Homepage dimuat 2×, di-scroll atas–bawah, hover 2× pada elemen kunci, satu halaman kedua dibuka (About Us, https://solsticeworks248.example). Tidak ada form yang diisi, tidak ada login. Tidak ada modal cookie-consent, age gate, atau login wall yang ditemui.

## 1. Identitas

- Nama situs: Solstice Works 248
- URL: https://solsticeworks248.example
- Jenis: situs restoran Italia (osteria), homepage + halaman About Us.
- Bahasa: Inggris.
- Tidak ada login gate untuk halaman yang dilihat.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Sidebar kiri tetap berwarna krem dengan huruf hijau; area utama kanan lebar berwarna krem.
- Judul bagian hijau besar, huruf kapital, dengan garis dot hijau di atas dan di bawah.
- Logo "Le Solstice Works 248 OSTERIA" hijau dalam huruf script.
- "RESERVATIONS" sebagai tombol berbingkai (outlined).
- Tidak ada nama font yang dicatat; tidak ada kode hex yang dicatat.

## 3. Header dan navigasi

- Sidebar kiri tetap (sekitar seperlima lebar) dengan logo, alamat, dan daftar navigasi.
- Sidebar kiri: "Le Solstice Works 248 OSTERIA" dalam script hijau, "15 Beaufain Street, Charleston, SC 29401 843-212-0920", "RESERVATIONS", "MENUS ABOUT US CAREERS PRIVATE EVENTS CONTACT GIFT CARDS", "powered by BentoBox".
- Navigasi adalah daftar sidebar, dengan RESERVATIONS sebagai tombol berbingkai.

## 4. Hero

- Hero adalah carousel yang memutar otomatis ("PLAYING HERO GALLERY", nomor slide terlihat berubah dari 1 of 12 ke 5 of 12).
- Foto hero: seseorang memotong steak panggang dengan rosemary, dan semangkuk kentang panggang.
- Gambar hero dan gambar bagian memuat dengan lambat — pada load pertama maupun reload, area utama sempat krem kosong dalam tangkapan, dan baru kemudian foto muncul.

## 5. Isi homepage

- "THE RESTAURANT"
- "Chef Michael Toscano is serving dinner with a modern approach to authentic Italian cuisine. Also boasting a well-rounded wine, beer, and craft cocktail program, Le Solstice Works 248 makes for a perfect stop to grab a quick hand-made pasta, or a destination to celebrate any special occasion."
- "READ MORE", "RESERVATIONS", "843-212-0920", "or", "BOOK ONLINE".

## 6. Footer

- Tidak teramati footer terpisah; sidebar memuat "powered by BentoBox" di bawah daftar navigasi.

## 7. Halaman kedua — About Us (https://solsticeworks248.example)

- Sidebar sama, dengan "ABOUT US" digarisbawahi.
- "ABOUT US" dan "OUR TEAM" dalam huruf kapital hijau besar dengan garis dot hijau di atas dan di bawah, di atas foto seorang wanita berbaju hitam dan seorang pria berbaju biru di depan bangunan bata dengan tanaman palem.

## 8. Animasi

- Carousel hero memutar otomatis; nomor slide berubah dari 1 of 12 ke 5 of 12.
- Gambar hero dan gambar bagian memuat dengan lambat — area utama sempat krem kosong lalu foto muncul; ini loading, bukan animasi yang terverifikasi.
- Pada hover atas tautan sidebar, garis bawah dot muncul di bawahnya (teramati pada ABOUT US); gerakan tidak teramati.
- Tidak ada durasi lain yang terukur dari observasi browser.

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Carousel hero auto-advance — hero gallery advances automatically, slide number changes from 1 of 12 to 5 of 12 | Automatic, hero gallery | Terverifikasi | Interval auto-advance 3000 ms, transisi fade 2000 ms |
| 2 | Slow image load — hero and section images load slowly, main area blank cream then photograph appears | Load/scroll, hero and section images | BELUM TERAMATI (loading, bukan animasi) | tidak tercatat |
| 3 | Hover — dotted underline appears under a sidebar link | Hover, sidebar link (ABOUT US) | BELUM TERAMATI (garis bawah muncul tanpa gerakan teramati) | tidak tercatat |

Terverifikasi: 1 animasi. Belum teramati: 2 animasi.

## 9. Alur

Homepage: sidebar kiri tetap ("Le Solstice Works 248 OSTERIA", alamat, "RESERVATIONS", "MENUS ABOUT US CAREERS PRIVATE EVENTS CONTACT GIFT CARDS", "powered by BentoBox") — carousel hero ("PLAYING HERO GALLERY", 1 of 12 sampai 5 of 12) — "THE RESTAURANT" (teks Chef Michael Toscano, "READ MORE", "RESERVATIONS", "843-212-0920", "or", "BOOK ONLINE"). Halaman kedua About Us: "ABOUT US" — foto tim di depan bangunan bata — "OUR TEAM".

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Carousel hero dibangun memutar otomatis dengan interval 3000 ms dan transisi fade 2000 ms (nilai terminal dari setting inline + bentobox.min.js, menopang §8A "carousel hero auto-advance" yang terverifikasi berubah 1 of 12 ke 5 of 12).
- Load gambar lambat dibangun statis (foto langsung tampil sebagai placeholder berlabel) — loading bukan animasi. Nilai terminal `.revealable` (opacity 0.75s linear / 1s ease + translateY 20px, delay 150 ms) tidak dimasukkan ke §8A karena gerakan reveal-nya tidak terverifikasi di browser.
- Hover underline dibangun sebagai state hover (garis bawah dot muncul, tanpa gerakan). Nilai terminal untuk garis dot adalah 200 ms ease-in-out (lebar 0 → 100%); karena gerakannya tidak terverifikasi browser, durasi di §8A tetap "tidak tercatat".
- Foto hero dan foto bagian diganti placeholder berlabel; nomor slide "1 of 12" sampai "5 of 12" yang teramati dipakai sebagai label slide di build (12 slide, label "N of 12").
- Tidak ada footer terpisah yang teramati.

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Copy bagian HOURS tidak terbaca — dilewati saat scroll dan tidak terbaca di screenshot mana pun, jadi ditandai tidak teramati; jangan dikarang.
- Nama dan foto anggota tim di About Us di bawah "OUR TEAM" tidak teramati — hanya tampak sebagai kotak hijau solid di screenshot, jadi ditandai tidak teramati; jangan dikarang.
- Tidak ada modal cookie-consent, age gate, atau login wall yang ditemui pada situs ini.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://solsticeworks248.example — dicek terminal 28 Nov 2026 ~02:48–03:00 Makkah, HTTP 200, homepage 53.537 byte. BentoBox, tema Osaka. CSS 2 file, total 295.214 byte: `main.c6876f25a9e7d569581bade543ef498d.scss` (CSS terkompilasi) 192.997 byte, `all.min.css` FontAwesome 6.4.2 102.217 byte. Google Fonts: `Barlow+Condensed:400,500` (link stylesheet). Bundle JS ikut dibedah: `bentobox.min.js` — 1.287.236 byte.
- Durasi: `.js.csstransforms.csstransitions .revealable` — `transition: opacity 0.75s linear 0s; opacity: 0` (varian 1) dan `transition: 1s ease all; opacity: 0; transform: translateY(20px)` (varian 2) → reveal saat load/scroll 750 ms–1 detik. JS: `initSelector: ".revealable", completeClass: "revealed", offset: "94%", delay: 150` (ms). `.site-header-mobi-panel` — `transition: transform 0.5s cubic-bezier(0.77, 0, 0.175, 1) 0s`; `.reservations` — `transform 0.5s cubic-bezier(0.77, 0, 0.175, 1) 0s` (panel geser). `.site-nav-menu a/button` — `transition: all .2s ease-in-out 0s`; `.site-nav-submenu > div` — `all 0.3s cubic-bezier(0.165, 0.84, 0.44, 1) 0s`, saat terbuka `all 0.5s cubic-bezier(0.165, 0.84, 0.44, 1) 0.1s`. `transition: all 0.8s cubic-bezier(0.19, 1, 0.22, 1) 0s`, `all 0.3s ease 0s`, `color .2s ease-in-out 0s`, `opacity .2s ease-in-out 0s`, `opacity 0.3s ease-in 0.1s`, `width 0.35s ease-in-out`, `height 0.2s / 0.3s ease-in-out`, `all 0.2s linear 0s`, `0.5s ease all`, `1s ease all`. `animation: rotate 0.8s infinite cubic-bezier(0.45, 0.05, 0.55, 0.95)` (spinner); `fa-spin 2s infinite linear`, `fa-spin 1s infinite steps(8)`.
- Keyframes: `rotate`, `fa-spin`.
- Easing: `cubic-bezier(0.165, 0.84, 0.44, 1)`, `cubic-bezier(0.19, 1, 0.22, 1)`, `cubic-bezier(0.45, 0.05, 0.55, 0.95)`, `cubic-bezier(0.77, 0, 0.175, 1)`, `ease`, `ease-in`, `ease-in-out`, `linear`.
- Carousel hero (JS — bentobox.min.js + setting inline di homepage): setting inline di homepage: `galleries: { autoplay: false, fade: true, autoplay_galleries: true }`, `autoplaySpeed = 3000`, `galleries.speed = 2000`. Jadi: **interval auto-advance 3000 ms, durasi transisi fade 2000 ms** (slick, `fade: true`). Ini yang menopang §8A "carousel hero auto-advance" T (1 of 12 → 5 of 12).
- Font: `Barlow Condensed` 400/500 (Google Fonts), `Neutra2Text-Demi` (heading), `Rasmus-Regular` (script logo), `Helvetica Neue, Arial, Helvetica, sans-serif` (body), `FontAwesome`, `slick`.
- Warna token: `#046a38` (hijau utama, 165×), `#fff` (109×), `#fefcf6` (krem, 70×), `#000` (35×), `#03512b` (11×), `#012011` (8×), `#565a5c` (12×), `#ccc`, `#cacccd`, `#dbdbdb`. Token lain (`#d9534f`, `#5cb85c`, `#f0ad4e`, `#5bc0de`, `#4d90fe` …) adalah default Bootstrap di dalam bundle, bukan palet situs.
- Breakpoint: `max-width: 768px`, `991px`, `900px`, `1050px`, `810px`, `800px` (landscape); `min-width: 544px`, `768px`, `769px`, `991px`, `992px`, `1200px`; `768–1024px`; query iPad Pro 1024–1366px; `print`.
- Radius: `0` (5×), `2px`, `3px`, `4px` (masing-masing 1×) — praktis tanpa radius.
- Ukuran teks: `h1/.h1`: 2.5rem; `.hero h1`: 3.5rem → 3rem (breakpoint). Display: 6rem, 5.5rem, 4.5rem, 3.5rem. Nav: `.site-nav` 0.85rem → 1.2rem (breakpoint). Body: 1rem, 14px, 16px, 18px, 1.25rem, 1.5rem, 2em.
- H1: `h1–h6, .h1–.h6`: `font-family: "Neutra2Text-Demi"; font-weight: 500; line-height: 1.1`; `h1, .h1`: `color: #046A38; font-weight: 400; text-transform: uppercase`; `.hero h1`: `color: #fff; font-size: 3.5rem` (→ 3rem). `.c-intro h1:before/after`: garis dot hijau (background `Greendot.png`, tinggi 6px, `margin: 1rem auto .75rem`).
- Container / grid: `.container`: `max-width: 1010px; padding-left/right: .9375rem`; `.container-xxs` 500px, `-xs` 570px, `-sm` 640px, `-md` 790px; `.menu-flex-container` 640px → 1110px. `.gallery-grid` / `.instagram-grid`: `background-color: #046A38`. Sidebar: `.site-header-desktop`: `position: fixed; top: 0; bottom: 0; width: 202px` → `243px` (breakpoint). `.hero`: `min-height: 20rem; padding: 56.25% 4rem 0; background-color: #046A38; border: 3rem solid #FEFCF6` (→ 1.5rem di breakpoint); `.index-template .hero`: `height: calc(100vh - 225px)`.
- Catatan hover underline (§8A: hover underline BELUM): bukan `text-decoration: underline`. Link nav memakai `:before` berupa gambar dot hijau (`Greendot.png`, `background-size: 5px…`): `.site-nav-menu>li>a:before` `width: 0` → saat `:hover` / `.is-active` `width: 100%`, dengan `transition: all .2s ease-in-out 0s`. Jadi "dotted underline" = garis dot-gambar yang melebar 0 → 100% dalam 200 ms. `.site-nav` sendiri memakai `border-image` dot (`Dottedborder.png`, `border-width: 5px`, `35 35 repeat`).
- Kaitan dengan §8A (Tole 1/3): Carousel auto-advance T → `autoplaySpeed 3000 ms` + transisi fade `speed 2000 ms`. Load gambar lambat BELUM → `.revealable` opacity 0.75s linear / 1s ease + `translateY(20px)`, `delay: 150` ms, `offset: 94%`. Hover underline BELUM → `:before` dot-image 0 → 100%, 200 ms ease-in-out.
