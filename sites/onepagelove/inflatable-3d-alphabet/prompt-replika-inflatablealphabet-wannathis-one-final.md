# Prompt Replika 1:1 — Pebble Craft Digital 3D Pebble Craft Digital — https://pebblecraftdigital.example

Buat replika 1:1 situs di atas sebagai SATU file index.html mandiri (CSS dan JS inline, tanpa aset eksternal, tanpa gambar, tanpa preview). Ikuti spesifikasi di bawah ini persis.

ATURAN DASAR (tidak boleh dilanggar):
1. Teks disalin VERBATIM persis seperti di spesifikasi, termasuk typo, ejaan aneh, dan kata yang tersambung tanpa spasi. Jangan lengkapi teks yang terpotong atau tertutup.
2. Warna dideskripsikan dengan kata-kata saja. JANGAN karang kode hex warna dan JANGAN karang nama font. Di build, font-family hanya keluarga generik (sans-serif, serif, monospace).
3. Durasi animasi: pakai "tidak tercatat" kecuali spesifikasi mencatat durasi terukur. JANGAN karang angka durasi.
4. Banner cookie/persetujuan dan dialog pop-up TIDAK PERNAH direplika di build. Teksnya hanya ada di bagian 12 spesifikasi.
5. TANPA elemen audio di build. Video diganti placeholder berlabel tanpa pemutaran.
6. Tulis huruf kapital secara literal apa adanya; jangan pakai properti CSS yang mengubah kapitalisasi teks.
7. Teks yang hanya ada di data halaman (bagian 12) TIDAK masuk ke build.
8. Tabel per-animasi di bagian 8A harus direplika apa adanya; hanya animasi berstatus Terverifikasi yang diimplementasikan sebagai gerakan di build, sisanya tampil statis.

# Spesifikasi Replika 1:1 — Pebble Craft Digital 3D Pebble Craft Digital — https://pebblecraftdigital.example

Gabungan No. 544 (DPS batch 69, OnePageLove). Diobservasi live 28 Nov 2026 (~03:45–03:55 Makkah), browser cloud Env 1, desktop 1919×998. Homepage dimuat 2×, di-scroll penuh, hover 2× pada elemen kunci, satu halaman kedua dibuka (LICENSE, situs induk pebblecraftdigital.example). Popup Black Friday tidak diklik dan tidak ditutup. Sebagian besar gambar produk TIDAK termuat di kedua load. Teks HANYA dari screenshot (bukan page data).

## 1. Identitas

- Nama situs: Pebble Craft Digital
- URL: https://pebblecraftdigital.example
- Jenis: toko produk digital — set huruf 3D tiup (Pebble Craft Digital) untuk desainer; satu homepage + halaman kedua LICENSE di domain induk.
- Bahasa: Inggris.
- Tidak ada login gate. Tidak ada banner cookie yang teramati di homepage. Popup promosi Black Friday ada di kiri bawah (bukan cookie modal) dan tidak diklik.

## 2. Struktur

Urutan homepage dari atas ke bawah:

1. Header.
2. Hero.
3. Seksi DIVERSE COLORS.
4. Marquee (strip kuning).
5. Seksi WHAT CAN YOU DO.
6. Seksi FULL PREVIEW.
7. Seksi GET YOUR COPY TODAY.
8. Footer.

Popup Black Friday menempel di kiri bawah sepanjang observasi (tidak dibangun, lihat §12).

## 3. Warna (kata-kata saja, described, no hex published)

- Header dan hero: latar biru terang; huruf hero kuning besar; kata "WITH" putih; garis miring putih.
- Seksi DIVERSE COLORS: latar putih; dua area gambar besar berwarna pink polos (blank, gambar tidak termuat).
- Marquee: strip kuning, teks hitam tebal.
- Seksi WHAT CAN YOU DO dan GET YOUR COPY TODAY: latar abu pucat.
- Seksi FULL PREVIEW: latar putih; toggle "COLOR" kuning dengan teks merah (terpilih), "BLACK" putih dengan teks hitam.
- Footer: latar putih, teks hitam.
- Tidak ada kode hex yang dicatat di bagian ini (nilai terukur hanya di section INSPEKSI TERMINAL pada prompt final).

## 4. Tipografi (kata-kata saja, described, no hex published)

- Huruf hero besar, tebal, membulat, kuning; kata "WITH" lebih kecil, putih, dengan tanda bintang.
- Garis miring di hero: serif miring (italic), putih.
- Judul-judul seksi: huruf kapital besar.
- Marquee: huruf hitam tebal.
- Tidak ada nama font yang dicatat di bagian ini (nilai terukur hanya di section INSPEKSI TERMINAL pada prompt final).

## 5. Layout

- Header satu baris: "RAW" di kiri, "DOWNLOAD" dengan ikon panah kecil di kanan.
- Hero terpusat; area besar kosong di antara "WITH" dan garis miring — tempat huruf 3D "RAW" seharusnya tampil, gambar tidak termuat (blank biru).
- DIVERSE COLORS: judul, dua area gambar besar berdampingan (blank), lalu daftar "IN THE BOX".
- Marquee: strip penuh lebar, teks terpotong di kedua tepi.
- WHAT CAN YOU DO: area gambar besar di atas (blank), lalu judul, teks, dan baris kata outline.
- FULL PREVIEW: judul, toggle dua pill, area grid huruf besar (blank).
- GET YOUR COPY TODAY: dua kartu pembelian berdampingan.
- Footer tiga kolom.

## 6. Komponen

- Toggle COLOR/BLACK (dua pill): "COLOR" terpilih, "BLACK" tidak terpilih. Toggle TIDAK diganti saat observasi — build menampilkan tampilan COLOR seperti terlihat.
- Dua kartu pembelian dengan tombol "BUY NOW" dan "SUBSCRIBE".
- Badge starburst "BLACK FRIDAY SALE" di area kartu pembelian.
- Popup Black Friday (§12 saja, tidak dibangun).
- Footer tiga kolom: "PRODUCTS", "INFO", "FOLLOW US".

## 7. Konten/teks

### 7.1 Header

- Kiri: "RAW".
- Kanan: "DOWNLOAD" dengan ikon panah kecil.

### 7.2 Hero

- "Pebble Craft Digital 3D Pebble Craft Digital"
- "WITH" (lebih kecil, putih, dengan tanda bintang)
- Garis miring putih: "PLAYFUL SET FOR DESIGNERS, SMM CREATIVES AND ALL WHO NEED A BOLD GRAPHICS" [sic — baris berakhir di situ di screenshot].
- Area huruf 3D "RAW" di antara "WITH" dan garis miring: blank biru, gambar tidak termuat.

### 7.3 Seksi DIVERSE COLORS

- Judul sebagian tertutup popup Black Friday, yang terlihat: "VERSE COLORS" / "R DIVERSE" / "OJECTS" [covered — judul lengkap tidak terlihat di screenshot].
- Dua area besar berwarna pink polos di bawah judul — gambar tidak termuat.
- Teks yang terlihat di bawahnya: "IN THE BOX" / "SET INCLUDES 27 LETTERS PNG+JPG" / "EASY EDITABLE" / "BACKGROUND REMOVED" / "COLOR VARIATIONS".
- Dua baris lagi sebagian terlihat di satu tampilan: "IN THE BOX" [terulang] dan baris yang diawali "…WITH ANY …" [truncated] — tidak tercatat penuh (lihat §12).

### 7.4 Marquee

Strip kuning, teks hitam tebal, terpotong di kedua tepi, dibaca sebagai pita horizontal berulang:

- "…TTAILS" [truncated]
- "PREMIUM RENDERS"
- "SUPER STYLISH"
- "ATTENTION TO DETAILS"
- "PR…" [truncated]

### 7.5 Seksi WHAT CAN YOU DO

- "WHAT CAN YOU DO WITH THE SET"
- "27 Pebble Craft Digital CHARACTERS"
- "READY-TO-USE LETTERS WILL SPEED UP AND UPGRADE THE DESIGN PROCESS. IT'S NOT JUST AN Pebble Craft Digital, IT'S A UNIVERSAL LANGUAGE OF JOY FOR YOUR DESIGN."
- "PERFECT FOR"
- "THE Pebble Craft Digital HAS A TRANSPARENT BACKGROUND AND WORKS PERFECTLY WITH ANY OF YOUR PROJECTS, CREATING A FUN AND RELAXED VIBE IN EVERY DESIGN."
- Huruf "A" kecil berlingkaran dengan outline pink di sebelah kanan judul.
- Baris kata outline besar: "BRANDING", "CARDS", "SMM", "POSTERS".
- Teks kecil di bawahnya: "SOCIAL MEDIA", "BRANDING", "POSTERS", "WEB".
- "WE OFFER 5 COLOR VARIATIONS OF THE WHOLE SET, SO YOU CAN CHOOSE THE PALETTE THAT FITS BEST".
- Area gambar besar di atas seksi ini blank — gambar tidak termuat.

### 7.6 Seksi FULL PREVIEW

- "FULL PREVIEW"
- Toggle: "COLOR" (kuning, teks merah, terpilih) dan "BLACK" (putih, teks hitam).
- Area grid huruf besar di bawah toggle blank putih — grid huruf tidak termuat di screenshot, tidak ada huruf yang terlihat.
- Label kecil "©" dan "01." terlihat di tepi area itu.

### 7.7 Seksi GET YOUR COPY TODAY

- "GET YOUR COPY TODAY"
- Kartu kiri: "PURCHASE" / "ONE TIME PAYMENT" / "$42" (dicoret) "$21" / "BUY NOW" / "SAVE 50%" / "THE FULL SET OF LETTERS, NUMBERS, AND SYMBOLS IN ALL COLORS, READY TO USE FOR COMMERCIAL AND PERSONAL PROJECTS."
- Kartu kanan: "TRY" / "MONTHLY SUBSCRIPTION" / "$12" (dicoret) "$6/MONTH" / "SUBSCRIBE" / "SAVE 50%" / "YOU GET ACCESS TO ALL OUR PRODUCTS WITH PRO ACCESS. CHECK OUT THE SUBSCRIPTION PAGE TO SEE THE FULL LIST."
- Badge starburst: "BLACK FRIDAY SALE".
- Teks kecil di bawah kartu: "SECURE CHECKOUT" dan "INSTANT DOWNLOAD".

### 7.8 Footer

- Kolom "PRODUCTS": "MOCKUPS" / "ABSTRACT" / "FREEBIES" / "CHARACTERS" / "THEMES" / "PRO ACCESS".
- Kolom "INFO": "LICENSE" / "AFFILIATE PROGRAM" / "BLOG" / "ORDER CUSTOM" / "TERMS OF USE" / "hello@pebblecraftdigital.example".
- Kolom "FOLLOW US" (tautan sosial di kolom ini tidak terbaca sebagai teks di screenshot — tidak tercatat).
- "© 2026 ALL RIGHTS RESERVED" [sebagian tertutup popup Black Friday; hanya "RESERVED" dan fragmen yang terlihat di tepi bawah — lihat §11].

## 8. Animasi

- Strip marquee kuning: tampil sebagai pita horizontal berulang ("PREMIUM RENDERS", "SUPER STYLISH", "ATTENTION TO DETAILS"); tidak ada gerakan yang terukur dari screenshot diam.
- Hover pill toggle "COLOR" dan "BLACK" (diulang 2×): tidak ada perubahan warna, ukuran, atau preview yang terlihat di screenshot.
- Load/reload halaman: gambar produk tetap blank/tidak termuat di kedua load, jadi tidak ada animasi load atau fade-in yang terlihat.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Status | Durasi / Easing | Keterangan |
| --- | --- | --- | --- | --- |
| 1 | Strip marquee kuning — pita horizontal berulang ("PREMIUM RENDERS", "SUPER STYLISH", "ATTENTION TO DETAILS") | BELUM TERAMATI | tidak tercatat | Gerakan tidak terukur dari screenshot; strip tidak punya animation/transition di CSS maupun di inflatables-v0.js; build marquee statis |
| 2 | Hover toggle "COLOR"/"BLACK" — tidak ada perubahan terlihat | BELUM TERAMATI | tidak tercatat | Hover diulang 2× tanpa perubahan terlihat; tidak ada transition pada toggle di CSS |
| 3 | Load/reload — gambar produk tetap blank/tidak termuat | BELUM TERAMATI | tidak tercatat | Tidak ada animasi load/fade gambar di CSS; gambar blank di kedua load |

Terdokumentasi: 0 animasi. Belum teramati: 3 animasi.

## 9. Halaman kedua — LICENSE (https://pebblecraftdigital.example)

Halaman kedua ini adalah situs induk pebblecraftdigital.example — DIDOKUMENTASIKAN, TIDAK DIBANGUN.

- Strip hitam di atas yang mengulang "GET 50% DISCOUNT ON ALL PRODUCTS" dan "BLACK FRIDAY SALE".
- Navigasi: "Mockup catalog", "Free mockups", "Illustrations", "Motion", "Online tools", ikon pencarian, ikon lonceng.
- Judul terpusat: "Licenses", dengan toggle di bawahnya: "Subscription" (hitam, terpilih) dan "Single product" (putih).
- Tiga kartu plan:
  - "Individual plan" / "For individual creators or businesses with fewer than 10 employees" / "Can be used for:" — "Commercial and personal design projects", "Client or freelance work", "Marketing materials, presentations, and internal company use", "Portfolio or promotional visuals for yourself or your business".
  - "Business plan" / "For companies with 10–30 employees using assets in personal and commercial projects" / "Can be used for:" — "Commercial design projects for your company or clients", "Digital and printed marketing materials with limited circulation", "Internal or client-facing presentations and campaigns", "Modifying and adapting assets for client work and" [truncated di tepi bawah tampilan].
  - "Enterprise plan" (kartu hitam, teks putih) / "For companies with more than 30 employees" / "Can be used for:" — "Digital or physical products for sale with unlimited circulation", "Global advertising and marketing campaigns", "Unlimited use across company-owned brands, subsidiaries, or social media accounts", "Native apps, web apps, or games".
- Sisa halaman (daftar "Cannot be used for" dan teks bawah) berada di bawah tampilan yang tertangkap — tidak tercatat.

## 10. Responsif

Hanya ukuran desktop yang dicek (1919×998). Tampilan lain: not verified.

## 11. Catatan — kontradiksi dan stand-in

- Judul seksi DIVERSE COLORS dibangun dari fragmen yang benar-benar terlihat ("VERSE COLORS" / "R DIVERSE" / "OJECTS"); judul lengkap tidak terlihat utuh karena tertutup popup, jadi tidak dilengkapi.
- Marquee dibangun STATIS (tanpa gerakan) dengan fragmen yang terlihat di screenshot; tidak ada durasi terukur — strip tidak punya animation/transition di CSS maupun di inflatables-v0.js (lihat section INSPEKSI TERMINAL pada prompt final).
- Toggle COLOR/BLACK tidak diganti saat observasi; build menampilkan tampilan COLOR (terpilih) seperti terlihat, dan toggle dibangun statis (tidak berfungsi mengganti preview).
- Gambar produk mayoritas blank di kedua load → diganti placeholder berlabel; grid huruf FULL PREVIEW juga blank → placeholder berlabel.
- "© 2026 ALL RIGHTS RESERVED" dibangun lengkap seperti yang dikutip laporan, padahal hanya "RESERVED" dan fragmen yang terlihat di tepi bawah (tertutup popup) — dicatat di sini apa adanya.
- Tidak ada animasi stand-in di build ini: semua baris §8A BELUM TERAMATI dan dibangun statis.
- Kontradiksi (dicatat dua arah, tidak didamaikan):
  - Baris "DIVERSE COLORS FOR DIVERSE PROJECTS" (disebut di laporan sebagai baris yang tidak dikutip lebih jauh) vs fragmen yang benar-benar terlihat "VERSE COLORS" / "R DIVERSE" / "OJECTS" — yang pertama tidak terlihat utuh, yang kedua yang teramati.
  - "IN THE BOX" muncul dua kali di seksi DIVERSE COLORS (sekali sebagai judul daftar, sekali terulang sebagian) — keduanya dicatat apa adanya.
  - "© 2026 ALL RIGHTS RESERVED" (baris footer seperti dikutip laporan) vs hanya "RESERVED" dan fragmen yang terlihat di tepi bawah — keduanya dicatat apa adanya.
  - Halaman kedua LICENSE berada di domain induk pebblecraftdigital.example, bukan di subdomain pebblecraftdigital.example — dicatat apa adanya.

## 12. Yang TIDAK direplika / tidak teramati

- Popup Black Friday (kartu hitam, kiri bawah): teksnya "BLACK FRIDAY SALE" / "GET 50% OFF EVERYTHING" / "GET" (tombol) dan tanda "×" — teks hanya ada di sini, TIDAK dibangun di build.
- Baris "IN THE BOX" [terulang] dan "…WITH ANY …" [truncated] di seksi DIVERSE COLORS — tidak tercatat penuh, tidak dikutip di build.
- Tautan sosial kolom "FOLLOW US" di footer — tidak terbaca sebagai teks di screenshot, tidak dikarang.
- Sisa halaman LICENSE di bawah tampilan ("Cannot be used for" dan teks bawah) — tidak tercatat, tidak dibangun.
- Gambar produk / huruf 3D "RAW" / grid huruf FULL PREVIEW — tidak termuat di observasi, diganti placeholder berlabel di build.
- Tidak ada banner cookie, pop-up newsletter, atau chat widget yang teramati di situs ini.
## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://pebblecraftdigital.example — dicek terminal 28 Nov 2026 (~03:56 Makkah), homepage HTTP 200, **82.809 byte**.
- CSS: **5 file berhasil diunduh** — `normalize.css` 904 byte terkompresi → 1.895, `webflow.css` 7.356 → 29.435, `inflatables-v6.css` 8.075 → 73.629, `coupon-v12.css` 809 → 2.678, `pro-access-v2.css` 829 → 2.422 byte (setelah gunzip). Total ±110.059 byte. 0 blok `<style>` di HTML; 8 atribut `style=` inline.
- H1: ADA — `<h1 class="heading-1">Pebble Craft Digital 3D Pebble Craft Digital</h1>`. Harga ADA di HTML: `$42` 1×, `$21` 1× (sesuai laporan). Teks strip marquee ADA di HTML sebagai teks biasa: `.ticker-wrapper` berisi 7× `<div class="text-italic ticker">` ("Attention to details" / "Premium renders" / "Super stylish" berulang) — tapi teks heading seksi lain tetap 0× di HTML (teks gambar), sesuai laporan. `data-w-id` (Webflow Interactions) ada di `.ticker-wrapper`.
- Durasi (properti transition/animation saja): **TIDAK ADA durasi animasi milik situs ini.** Yang ada hanya chrome generik Webflow (`webflow.css`): `transition: all .3s` (2×, panah lightbox `.w-lightbox-left/right`), `animation: spin .8s infinite linear` (2×, spinner lightbox `.w-lightbox-spinner`), `transition: background-color .1s, color .1s` (1×, dot slider `.w-slider-dot`). Tidak ada `transition`/`animation` lain di kelima file.
- Keyframes: `spin` saja (Webflow lightbox). **Tidak ada keyframes marquee.**
- Easing: tidak ada `cubic-bezier` / kata `ease` di luar chrome Webflow. Tidak ada.
- Font: `Objectsans, sans-serif` (13× + 3× `Objectsans` saja); `@font-face Objectsans` Regular 400 + Heavy 900 (`.otf`, `font-display: swap`); `'Times now', sans-serif` (3×; `@font-face 'Times now'` Light Italic 300 + SemiBold Italic 600, `.otf`) — dipakai teks miring (`.text-italic`, marquee).
- Warna (teratas): `#000` 53×, `#fff` 25×, `#ddd`, `#222`, `#999`, `#333`, `#ccc`, `#FFDFE6` (4×), `#f097e3` (4×, pink section-2), `#fafafa`, `#c8c8c8`, `#5cbef5` (3×, biru hero), `#fed510` (3×, kuning strip marquee), `#f8d001` (2×, kuning H1), `#3898ec`, `#0082f3`, `#ff0`.
- Breakpoint: `max-width: 991px`, `max-width: 767px`, `max-width: 479px` (masing-masing 2–3×), `min-width: 768px`, `min-width: 1440px`, `min-width: 1920px`.
- Radius: `border-radius: 100px` (4×, pil tombol), `100%`, `50%`, `20px`, `3px`.
- Ukuran teks: `14px` (6×), `20px` (5×), `18px`, `36px`, `24px`, `48px`, `62px`, `56px`, `28px`, `12px`, `8px`. **H1:** `.heading-1 { font-family: Objectsans; color: #f8d001; font-size: 62px; line-height: 62px; font-weight: 900; text-transform: uppercase; text-align: center; text-shadow: 2px 2px 0 #000 }` — `56px/56px` pada ≤991 px, `48px/48px` pada ≤479 px; `.heading-1.purchase { font-size: 47px }` (48 px mobile). `.hero-title { width: 45%; max-width: 800px }` (90% mobile).
- H1 / container / grid: H1 seperti di atas. Hero: section biru `#5cbef5` + noise (`noise-raw.png`, `background-size: 174px 174px`). **Marquee: `.ticker-wrapper { display: flex; overflow: hidden; width: 100%; height: 60px; background-color: #fed510; border: 1px solid #000 }`, `.text-italic.ticker { font-size: 36px; line-height: 26px; margin-left: 90px; flex: 0 0 auto }` — TANPA properti `animation`/`transition` apa pun di CSS; `inflatables-v0.js` (53.933 byte, dicek) tidak mengandung `ticker`/`marquee`/`setInterval`/`requestAnimationFrame`/`translateX`/`animate(`. Gerakan strip (bila ada) hanya bisa berasal dari runtime Webflow IX2 (`data-w-id` pada wrapper) yang definisinya tidak ada di file yang diunduh — durasinya tidak terukur di sini.** Toggle COLOR/BLACK: tidak ada selektor toggle di CSS yang diunduh. Container: `.section { overflow: hidden }`, `._1500-wrapper` / `._1500` (pembatas lebar), tanpa `.container` generik.
- CATATAN PEMETAAN §8A — tidak ada pemetaan §8A yang pasti.
  - (a) Strip marquee kuning: observasi mencatat strip sebagai "repeating horizontal band" tapi gerakannya TIDAK terukur dari screenshot; terminal: strip itu tidak punya animasi CSS (tanpa keyframes, tanpa `animation`/`transition`) dan JS situs tidak mengandung logika ticker — jadi tidak ada nilai durasi yang bisa dipetakan ke baris ini. (Nilai `.8s` spin dan `.3s`/`.1s` di atas milik lightbox/slider Webflow, bukan marquee.)
  - (b) Hover toggle COLOR/BLACK: tidak ada transition pada toggle di CSS; observasi juga tidak melihat perubahan. Tidak ada nilai untuk dipetakan.
  - (c) Load gambar produk: tidak ada animasi load/fade gambar di CSS; gambar blank di observasi. Tidak ada nilai untuk dipetakan.
