# Prompt Replika 1:1 — Papertrail Craft de Papertrail Craft — https://papertrailcraft.example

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

# Spesifikasi Replika 1:1 — Papertrail Craft de Papertrail Craft — https://papertrailcraft.example

Gabungan No. 489 (DPS #289, batch 58, SiteInspire). Diobservasi live 28 Nov 2026 (~02:28–02:38 +03, browser task, Env 1, desktop). Homepage dimuat 2×, di-scroll atas–bawah, hover 2× pada elemen kunci, satu halaman kedua dibuka (Profile). Tidak ada form yang diisi, tidak ada login. Tidak ada cookie modal atau age gate yang teramati.

## 1. Identitas

- Nama situs: Papertrail Craft
- URL: https://papertrailcraft.example
- Jenis: situs praktik desain multidisiplin, homepage kolase + halaman kedua Profile (/profile).
- Bahasa: Inggris.
- Tidak ada login gate untuk halaman yang dilihat.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Latar putih, teks hitam sangat besar, huruf condensed.
- Tile kolase diawali blok warna solid (hijau gelap, cokelat taupe, hijau-abu pucat) sebelum foto termuat.
- Tidak ada kode hex yang dicatat; nama font kustom tercatat di terminal (lihat bagian 11) — tidak dipakai sebagai nama font di build.

## 3. Header dan navigasi

- Navigasi atas: "Papertrail Craft Ltd", "SELECTEDWORK", "PROFILE" — ditulis tanpa spasi seperti render.
- Tidak ada menu lain yang teramati di homepage.

## 4. Hero

- Kolase foto dengan huruf hitam sangat besar.
- Headline: "DREAM BABY DREAM" dengan garis tipis melingkar di bawahnya, dan "Papertrail Craft DE Papertrail Craft Ltd" dalam huruf hitam besar bertumpuk di kanan.
- "DREAM BABY DREAM" tidak ada di HTML SSR (JS-rendered) — drafting tetap mengacu laporan browser (lihat bagian 11).

## 5. Isi homepage

- Kolase foto: mula-mula beberapa tile tampil sebagai blok warna solid hijau gelap, cokelat taupe, dan hijau-abu pucat; setelah menunggu, foto termuat di tile-tile itu, termasuk ruang makan dengan kursi kayu dan langit-langit berkubah putih berusuk dengan seluncuran spiral.
- Load kedua: kolase atas termuat dengan foto terlihat, termasuk interior malachite hijau zamrud di kiri dan ruangan berpanel kayu di bawahnya, dengan tulisan "DREAM BABY DREAM" dan "Papertrail Craft DE Papertrail Craft Ltd" yang sama.
- Homepage adalah kolase yang sangat panjang; panjang penuhnya dan footer tidak teramati — lihat bagian 12.
- Satu tile taupe besar masih belum teramati termuat pada load pertama.

## 6. Footer

- Footer homepage tidak pernah teramati di screenshot — lihat bagian 12.

## 7. Halaman kedua — Profile (https://papertrailcraft.example)

- Screenshot mendarat di tengah halaman pada daftar yang panjang.
- Kolom kiri, verbatim: "Papertrail Craft Ltd IS A MULTIDISCIPLINARY PRACTICE FOUNDED BY Papertrail Craft DE CÁRDENAS IN 2006. BASED IN NEW YORK CITY AND WORKING GLOBALLY, WE PROVIDE SERVICES WITHIN DESIGN AND INTERIORS, ART ADVISORY, FURNITURE DESIGN AND BRAND DEVELOPMENT ON COMMERCIAL AND RESIDENTIAL PROJECTS."
- "54 W 21ST ST., SUITE 1208, NEW YORK, NY 10010"
- "CONTACT: hello@papertrailcraft.example +1 212 965 8755"
- "INSTAGRAM NEWSLETTER"
- Kolom kanan, huruf hitam condensed sangat besar, ujung daftar press — "WIRED", "WSJ. MAGAZINE", "WWD" — diikuti "CLIENTS:" dan, sejauh terlihat di screenshot: "ANDRE BALAZS PROPERTIES", "AU PONT ROUGE", "BACCARAT", "BALICE HERTLING GALLERY", "BARNEYS NEW YORK", "CARTIER", "CHRISTIE'S", "CORCORAN SUNSHINE", "CROQUIS", "DELFINA DELETTREZ", "DEMISCH DANANT", "DORNBRACHT", "EDIE PARKER", "EQUINOX", "FORD MODELS", "GENTLE MONSTER", "GLOSSIER", "GOLDMAN PROPERTIES", "HBO", "HFZ CAPITAL", "JNBY", "KARTELL", "LVMH", "NEW MUSEUM", "NIKE", "NORDSTROM", dan "RELATED GROUP" terpotong di bawah. Sisa daftar tidak teramati — lihat bagian 12.

## 8. Animasi

- Load / tunggu: foto kolase fade/lazy-load dari blok warna solid menjadi foto penuh.
- Load halaman Profile: halaman tampak berada di tengah daftar yang berulang / auto-scroll terus-menerus — hanya "tampak" berulang, tidak teramati jelas.
- Hover 2× (pada "SELECTEDWORK" dan "PROFILE"): tidak ada perubahan yang terlihat.
- Tidak ada animasi timed lain yang teramati.

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Collage fade/lazy-load — collage photographs fade in from solid colour blocks to full photographs | Page load / wait, homepage collage | Terverifikasi | 0.2s cubic-bezier(.215,.61,.355,1) |
| 2 | Auto-scroll list — Profile CLIENTS / PRESS lists appeared to sit mid-list in a continuously repeating / auto-scrolling list | Page load, Profile | BELUM TERAMATI (hanya "tampak" berulang, tidak teramati jelas) | tidak tercatat |
| 3 | Hover (SELECTEDWORK, PROFILE) | Hover, top navigation | BELUM TERAMATI (tidak ada perubahan yang terlihat) | tidak tercatat |

Terverifikasi: 1 animasi. Belum teramati: 2 animasi.

## 9. Alur

Homepage: nav ("Papertrail Craft Ltd", "SELECTEDWORK", "PROFILE") — kolase foto + "DREAM BABY DREAM" + "Papertrail Craft DE Papertrail Craft Ltd" — kolase panjang ke bawah (tile foto termuat dari blok warna solid). Halaman kedua Profile: teks praktik (kolom kiri) + alamat + kontak + "INSTAGRAM NEWSLETTER" — daftar press dan "CLIENTS:" (kolom kanan).

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- "DREAM BABY DREAM" tidak ada di HTML SSR (0 kemunculan "DREAM"/"BABY" di HTML mentah) — teks kolase dirender lewat JS; drafting tetap mengacu laporan browser, dan headline dibangun di build seperti yang teramati di browser.
- Durasi collage fade 0.2s cubic-bezier(.215,.61,.355,1) berasal dari aturan `.lazy` di terminal — nilai terukur yang cocok dengan gerakan yang terverifikasi browser.
- `introAnim` 1.6s cubic-bezier(.215,.61,.355,1) di terminal adalah animasi intro `.project-slider`, BUKAN kolase homepage — tidak dipakai untuk baris kolase di §8A.
- Auto-scroll daftar Profile tidak terkonfirmasi dari terminal (tidak ada keyframes/marquee/interval untuk daftar di CSS/JS yang diperiksa) — tetap BELUM TERAMATI dan tidak dianimasikan di build.
- Footer homepage tidak pernah teramati — tidak dibangun di build.
- Nama font kustom tercatat di terminal (lihat INSPEKSI TERMINAL di prompt) — tidak dipakai sebagai nama font di build; build memakai keluarga generik saja.

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Kata besar "FUTURE" sebagian terlihat, terpotong di tepi kiri — tidak dibangun sebagai teks terpotong di build.
- Footer homepage tidak pernah teramati di screenshot.
- Sisa daftar CLIENTS/PRESS di halaman Profile tidak teramati di screenshot — hanya nama-nama yang tercantum di bagian 7 yang dibangun.
- Satu tile taupe besar masih belum teramati termuat pada load pertama — di build tile kolase dibangun sebagai placeholder berlabel.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://papertrailcraft.example — dicek terminal 28 Nov 2026 ~02:50–03:00 Makkah, HTTP 200, homepage 195.892 byte, `<title>Papertrail Craft de Papertrail Craft – Home</title>`.
- **Tidak ada `<h1>` di HTML homepage**; teks "DREAM BABY DREAM" juga **tidak ditemukan di HTML mentah** (0 kemunculan "DREAM"/"BABY") — teks kolase dirender lewat JS (Barba/Swiper + data), jadi drafting tetap mengacu laporan browser.
- CSS (1 file): `assets/dist/styles.min.css?v=1719504420` — HTTP 200, 25.033 byte (berisi Swiper).
- JS utama: `assets/dist/scripts.min.js?v=1719504420` — HTTP 200, 233.890 byte.
- Inline `style=` di HTML: 226 atribut — mayoritas `style=""` (62× kosong) dan `padding-top: XX%; background-color: #XXXXXX` pada tile kolase (placeholder warna sebelum lazy-load; contoh: `#9C9B97`, `#AAA5A2`, `#4A2D2F`, `#625F58`, `#564241`, `#CDC6BE`, `#927557`, `#92867A`, `#6F6D6E`, `#7B7A78`, `#C2C1BD` — warna placeholder tile, bukan token desain).
- Durasi / easing / keyframes terukur:
  - @keyframes (2): `introAnim` dan `swiper-preloader-spin`.
  - `introAnim`: `0%,to {transform:translateX(0)}`, `50% {transform:translateX(-10vw)}` — dipakai `.project-slider.intro-anim .swiper-wrapper .swiper-slide {animation:introAnim 1.6s cubic-bezier(.215,.61,.355,1)}`.
  - `swiper-preloader-spin`: `rotate(0deg)` → `rotate(360deg)`; dipakai `.swiper-lazy-preloader {animation:swiper-preloader-spin 1s infinite linear}`.
  - Durasi di properti transition/animation: 0.01s ×2 (nilai `transition-delay`/durasi sangat kecil di aturan Swiper), 0.2s ×2, 1s ×1, 0.6s ×1, 0.3s ×1, 1.6s ×1. Aturan site-specific:
    - `.lazy`: `opacity:0; transition:opacity .2s cubic-bezier(.215,.61,.355,1)` — **ini lazy-load/fade-in kolase §8A butir 1: 0.2s**.
    - `#mobile-header`: `transition:transform .6s cubic-bezier(.215,.61,.355,1)` (fixed, tinggi 52px).
    - `.projects-list.interactive .project .image-inner:after, :before`: `transition:transform .3s cubic-bezier(.215,.61,.355,1)`.
    - `.projects-list .project .image-translate`: `transition:transform .2s cubic-bezier(.215,.61,.355,1); overflow:hidden`.
  - Easing: `cubic-bezier(.215,.61,.355,1)` ×5, `linear` ×5 (Swiper).
  - JS (scripts.min.js): `setTimeout` 500ms ×1, 100ms ×1, 0ms ×3; `setInterval` 999ms ×1 — konteks: `setInterval(ae,999)` di lazysizes (polling lazy-load, bukan animasi konten); ada juga `setInterval(…,300)` pada slider kartu (klik, rotasi kartu tiap 300ms); `requestAnimationFrame` ×26. Interval 999ms bukan durasi auto-scroll list Profile — auto-scroll list tidak terkonfirmasi dari JS yang diperiksa (tidak ada `setInterval` untuk marquee/list di luar lazysizes/slider). `transitionend` ×1. Nilai `duration` eksplisit lain tidak terurai dari bundle minified.
- Font: `C1960` — @font-face ← `../fonts/c-1960.woff2` (satu-satunya font kustom; dipakai untuk teks besar/condensed). `swiper-icons` (ikon Swiper, base64). Tidak ada font lain di CSS.
- Warna token (hex): `#fff` ×8, `#000` ×2, `#ff4fff` ×2, `#007aff` ×1, `#9a32ff` ×1, `#0ff` ×1 (tiga terakhir dari aturan Swiper). Token situs: praktis hanya `#fff` (latar) dan `#000` (teks) — konsisten dengan laporan (putih/hitam + tile foto). Warna placeholder tile (inline style, lihat atas) bukan token.
- Breakpoint: `600px` ×9, `860px` ×13, `1024px` ×1, `1152px` ×3, `1280px` ×1, `1441px` ×2, `350px` ×1. Breakpoint utama: 350 / 600 / 860 / 1024 / 1152 / 1280 / 1441px.
- Radius: `50%` ×1, `0` ×1 — praktis tanpa radius (desain bersudut tajam).
- Ukuran teks: `.projects-title`, `.project-slider .project-slide-title .title`: `3.15rem`, `letter-spacing:-.18rem`, `line-height:.8`; ≤600px `1.85rem`, `letter-spacing:-.1rem`. `#mobile-menu.open`: `3.15rem` (≤600px `1.85rem`). `.profile-list` (daftar CLIENTS/PRESS Profile): `3rem`, `letter-spacing:-.057em`, `line-height:.8`; ≤1280px `2.7rem`; ≤1152px `2.4rem`; ≤1024px `2rem`; ≤860px `2.18rem`. Ukuran lain: `11.5px`, `12.5px`, `13px`, `14px`, `15px`, `65%`, `1.425rem`. H1: tidak ada aturan ukuran `h1` khusus — hanya reset (`h1–h6 {font-weight:inherit; font-size:inherit}`) dan reset margin.
- H1 / container / grid: H1 tidak tercatat (tidak ada di HTML; tidak ada ukuran khusus di CSS). `.container`: `width:100%`; `padding-top:calc(42px - 3px)` / `calc(52px - 3px)` / `calc(30px - 3px)` (varian konteks); max-width tidak tercatat. Grid: sistem kolom 24 — `.col-1` … `.col-24`, `width:calc((100% - 3px*24)/24*N + 3px*(N - 1))`, gutter 3px. `.feed {min-height:calc(100vh - 30px - 3px)}` (juga `var(--vh, 1vh)*100`).
- Catatan untuk §8A (489): collage fade/lazy-load didukung `.lazy {opacity:0; transition:opacity .2s cubic-bezier(.215,.61,.355,1)}` — **0.2s**, easing `cubic-bezier(.215,.61,.355,1)`; tile diawali blok warna solid (inline `background-color`) sesuai laporan. Intro slider: `introAnim 1.6s cubic-bezier(.215,.61,.355,1)` (translateX -10vw di 50%) — animasi intro `.project-slider`, bukan kolase homepage. Auto-scroll list Profile: **tidak terkonfirmasi** dari terminal (tidak ada keyframes/marquee/interval untuk list di CSS/JS yang diperiksa) — tetap "tidak tercatat", konsisten dengan laporan ("hanya 'tampak' berulang, tidak teramati jelas"). Hover: hanya `transform .2s/.3s` pada gambar proyek (`.image-translate`, `.image-inner`) — tanpa durasi hover lain; konsisten dengan "hover BELUM".
