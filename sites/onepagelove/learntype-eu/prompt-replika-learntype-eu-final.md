# Spesifikasi Replika 1:1 — Fieldnotes Systems

- **URL:** https://fieldnotessystems.example
- **JENIS SITUS:** Landing page penjualan buku/panduan desain font (satu halaman)
- **Tanggal observasi:** 30 Nov 2026, desktop viewport 1919×998, load 2x + scroll + hover 2x + klik "GET THE BOOK" + reload
- **Sumber:** laporan inspeksi DPS batch 186 (laporan-inspeksi-batch-186-dps.md) — bagian No. 1130
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published). Nilai hex dan nama font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL di prompt final.

## 1. IDENTITAS

- Nama situs: Fieldnotes Systems
- URL: https://fieldnotessystems.example
- Jenis situs: Landing page penjualan buku panduan desain font (satu halaman)
- Tanggal observasi: 30 Nov 2026
- Judul tab homepage: tidak tercatat di laporan
- Bahasa halaman: Inggris

## 2. PETA SITUS

- Satu halaman yang teramati (homepage); halaman kedua TIDAK ADA sebagai halaman terpisah.
- Halaman utama: homepage (https://fieldnotessystems.example)
- Halaman kedua yang dicoba: "GET THE BOOK" di header — klik menggulir halaman yang sama ke anchor pembelian, URL https://fieldnotessystems.example menampilkan "KICKSTART YOUR FONT DESIGN JOURNEY" dan slideshow "DIGITAL PDF".
- Navigasi header: logo "Fieldnotes Systems", "How To Design Fonts?", pill "GET THE BOOK".
- Tujuan klik "How To Design Fonts?": BELUM TERAMATI (tidak diklik).
- Tidak ada yang dibeli dan tidak ada tombol di luar anchor yang dipakai.

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Halaman putih dengan aksen merah murni di seluruh halaman.
- Header merah serif; pill "GET THE BOOK" putih ber-outline merah dengan teks merah.
- Headline hero merah gelap, sangat besar, tebal, condensed sans-serif.
- Section merah penuh layar dengan teks putih serif kontras tinggi.
- Gambar halaman buku dalam bingkai abu-abu pucat membulat; cover buku merah.
- Langkah aktif di daftar sticky berwarna merah; langkah non-aktif abu-abu.
- Footer dengan monogram "B" merah raksasa.
- Tidak ada warna lain yang tercatat di laporan.

## 4. TIPOGRAFI

(described, no font names published)

- Header serif merah bergaya sedikit old-style.
- Headline hero sans-serif condensed sangat besar dan tebal, merah gelap, tiga baris.
- Teks serif putih raksasa kontras tinggi di section merah.
- Judul section sans-serif tebal huruf besar; body sans-serif biasa.
- Label diagram anatomi huruf di dalam gambar.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Header: logo "Fieldnotes Systems" kiri, "How To Design Fonts?" tengah, pill "GET THE BOOK" kanan.
- Hero: eyebrow "Fieldnotes Systems:" di atas headline tiga baris "LEARN HOW TO DESIGN FONTS LIKE A PRO".
- Section merah penuh layar: "With" / "Fieldnotes Systems GUIDE".
- Strip marquee: "● ALL TIPS AND TRICKS TO DESIGN LIKE A PRO ● DESIGN FROM A TO Z ● FOR LATIN EXTENDED LANG…" (terpotong di tepi kanan).
- Section buku dengan gambar halaman buku dalam bingkai abu-abu membulat.
- Kolom kiri sticky berisi daftar "LEARN / THINK / SKETCH / DESIGN / PRODUCE" sementara halaman buku bergulir di kanan.
- Section PDF dengan slideshow (panah "‹" "›", dot "1" "2" "3" "4").
- Table of contents berupa baris accordion tertutup dengan "+".
- Footer: "PAYMENT METHODS", "Fieldnotes Systems TYPE", "WEBSITE", monogram "B" merah raksasa.
- Radius sudut, lebar maksimum, dan padding sisi: tidak tercatat di laporan (tidak diukur).

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://fieldnotessystems.example)
1. Header — "Fieldnotes Systems" / "How To Design Fonts?" / "GET THE BOOK"
2. Hero — "Fieldnotes Systems:" + "LEARN HOW TO DESIGN FONTS LIKE A PRO"
3. Section merah — "With" / "Fieldnotes Systems GUIDE"
4. "EVER WANTED TO DESIGN YOUR OWN FONT?"
5. Marquee strip — "● ALL TIPS AND TRICKS TO DESIGN LIKE A PRO ● DESIGN FROM A TO Z ● FOR LATIN EXTENDED LANG…"
6. Book section — "DESIGN FONTS STRAIGHT FROM THE Fieldnotes Systems." + "BLAZETYPE: HOW TO DESIGN FONTS?" + "Become a Font Designer"
7. "ALL YOU NEED TO KNOW TO DESIGN FONTS LIKE A PRO" + "OVER 10 YEARS OF EXPERTISE TO TEACH YOU EVERYTHING ABOUT FONT DESIGN AND TYPEFACE PRODUCTION."
8. Diagram anatomi huruf (label di dalam gambar)
9. "LEARNING TYPE DESIGN HAS NEVER BEEN SO EASY" + paragraf
10. "LEARN HOW TO DESIGN PROFESSIONAL FONTS" + "Kern Like a Pro"
11. Steps sticky — "LEARN / THINK / SKETCH / DESIGN / PRODUCE" + halaman buku di kanan
12. PDF section (anchor #get-the-book) — "KICKSTART YOUR FONT DESIGN JOURNEY" + "DIGITAL PDF" + slideshow
13. "GET THE Fieldnotes Systems" + paragraf
14. Table of contents — baris accordion + entri gambar
15. Footer — "PAYMENT METHODS" / "Fieldnotes Systems TYPE" / "WEBSITE" / "Made in Framer" / "Built and Designed by Paul" / "Back to Top ↑" / "©2023 Fieldnotes Systems Type" + monogram "B"

## 7. PER SECTION

### 7.1 Header
- "Fieldnotes Systems" (serif merah)
- "How To Design Fonts?"
- Pill "GET THE BOOK" (putih, outline merah, teks merah)
- Hover "GET THE BOOK" (2x): berubah dari pill putih ber-outline merah dengan teks merah menjadi pill merah solid dengan teks putih.

### 7.2 Hero
- "Fieldnotes Systems:" (serif dengan letterspacing; saat loading pink pucat dan letterspacing sangat lebar, lalu merah gelap dan rapat)
- "LEARN HOW TO DESIGN FONTS LIKE A PRO" (tiga baris; tidak ada saat load, hadir penuh di screenshot belakangan dalam load yang sama)

### 7.3 Section merah
- "With"
- "Fieldnotes Systems GUIDE"
- Section merah penuh layar; teks ini baked ke dalam file video teaser di situs asli, bukan teks DOM (lihat §11) — di build ditampilkan sebagai teks, apa adanya seperti yang terlihat di screenshot.

### 7.4 EVER WANTED TO DESIGN YOUR OWN FONT?
- "EVER WANTED TO DESIGN YOUR OWN FONT?"

### 7.5 Marquee strip
- "● ALL TIPS AND TRICKS TO DESIGN LIKE A PRO ● DESIGN FROM A TO Z ● FOR LATIN EXTENDED LANG…" (terpotong di tepi kanan seperti yang terlihat)

### 7.6 Book section
- "DESIGN FONTS STRAIGHT FROM THE Fieldnotes Systems."
- "BLAZETYPE: HOW TO DESIGN FONTS?"
- "Become a Font Designer"
- "Whether experienced or beginner: learn everything you need to know to design fonts from A to Z. From sketching to design and production, you'll master all the skills to become a professional font designer."
- "GET THE BOOK"

### 7.7 ALL YOU NEED TO KNOW
- "ALL YOU NEED TO KNOW TO DESIGN FONTS LIKE A PRO"
- "OVER 10 YEARS OF EXPERTISE TO TEACH YOU EVERYTHING ABOUT FONT DESIGN AND TYPEFACE PRODUCTION."

### 7.8 Diagram anatomi huruf (teks di dalam gambar)
- "Chromatique wagons", "Ascender", "Cap height", "x-height", "Baseline", "Overshoot", "Drop", "Shoulder", "Counter", "Head Serif", "Spur", "Drop ear", "Vertex", "Link/Join", "Ear", "Tail", "Crossbar", "Bowl", "Sidebearings", "Eye", "Finial", "Beak", "Master Type Anatomy"

### 7.9 LEARNING TYPE DESIGN HAS NEVER BEEN SO EASY
- "LEARNING TYPE DESIGN HAS NEVER BEEN SO EASY"
- "But there are so many different informations all around that the process of learning how to design fonts can become super hard!"
- "That's why we created this guide especially for designers like you who want to create their own fonts and typeface families!"

### 7.10 LEARN HOW TO DESIGN PROFESSIONAL FONTS
- "LEARN HOW TO DESIGN PROFESSIONAL FONTS"
- "Kern Like a Pro"
- "We decided to create this guide to teach and kickstart anyone interested in type design and font production to have an an easy access to all the required infos to master the type and font design craft!"
- "Learn how to think, sketch, design, space and kern and produce fonts like a real pro."
- "GET THE BOOK"

### 7.11 Steps sticky
- Daftar kiri sticky: "LEARN", "THINK", "SKETCH", "DESIGN", "PRODUCE" (hanya satu yang merah dalam satu waktu; sisanya abu-abu).
- Saat scroll, langkah aktif bergantian merah: "LEARN" merah, lalu "THINK" merah, lalu "SKETCH" merah, lalu "PRODUCE" merah, di screenshot berurutan. "DESIGN" tidak pernah tertangkap merah di screenshot mana pun — dicatat apa adanya.
- Halaman buku bergulir di kanan (cover buku merah, spread ligature, bezier paths, variable fonts, stroke endings — tanpa teks headline lain yang terbaca di screenshot).

### 7.12 PDF section (anchor #get-the-book)
- "KICKSTART YOUR FONT DESIGN JOURNEY"
- "DIGITAL PDF"
- "A 167 page PDF containing all our knowledge to kickstart you into font design and become a typeface designer"
- "Updated with 20+ pages on how to design Italics!"
- "Physical product available (French) here"
- "GET IT NOW"
- Panah slideshow "‹" dan "›", dot pagination "1", "2", "3", "4"
- Panah dan dot TIDAK diklik; tidak ada pergantian slide yang tertangkap.

### 7.13 GET THE Fieldnotes Systems
- "GET THE Fieldnotes Systems"
- "This book is for anyone who wants to learn or re-learn type and font design. To enhance their skills, to kickstart their type design journey and to master font design!"
- "Whether you are a pro or a beginner, art director or graphic designer, or any kind of designer for that matter, this book will teach you how to design fonts and become a type designer!"

### 7.14 Table of contents
- "TABLE OF CONTENTS"
- Baris accordion (tertutup, tidak diklik): "Introduction +", "Capital Letters +", "Lowercase Letters +", "Numbers +", "Punctuation & Symbols +", "Accents & Diacritics +", "Features & Misc…"
- Entri di gambar table-of-contents (dikutip apa adanya):
  - "Disclaimer P.002", "Advices From the Author P.002", "The Best Way to learn P.003", "Typeface Classification P.003", "Type Terminology P.004", "Type Anatomy P.005", "Serifs and Terminals P.006", "Sans-Serif Stroke Endings P.008", "X-height P.009", "Weight P.010", "Stem Balance P.011", "Balancing Shapes & Optical Corrections P.012", "Spacing & Sidebearing P.013", "How to test your spacing P.016", "Word Space P.017", "Numbers & Punctuation P.018", "Kerning P.019", "Designing Good Paths P.023", "Path Orientation and Order P.025", "Self-Intersection P.026", "Miscellaneous Tips P.027", "Optical Correction P.029", "Control Characters P.030", "Choosing a Glyphset to Work With P.033"

### 7.15 Footer
- "PAYMENT METHODS", "Credit Card", "PayPal", "Stripe"
- "Fieldnotes Systems TYPE", "Straight from the Fieldnotes Systems!", "hello@fieldnotessystems.example", "blazetype.eu"
- "WEBSITE", "Made in Framer", "Built and Designed by Paul"
- "Back to Top ↑"
- "©2023 Fieldnotes Systems Type", "All Rights Reserved"
- Monogram "B" merah raksasa.

## 8. KOMPONEN & INTERAKSI

- Hero letterspacing + fade-in (r1, Terverifikasi): saat load, eyebrow pink pucat dengan letterspacing sangat lebar dan headline utama tidak ada; di screenshot belakangan dalam load yang sama, eyebrow rapat dan merah gelap dan headline hadir penuh.
- Red section reveal/zoom (r2, BELUM): section tidak terlihat di hero, lalu memenuhi seluruh layar saat scroll berlanjut (scroll-driven).
- Steps highlight (r3, Terverifikasi): langkah aktif berubah merah saat halaman buku di kanan bergulir — "LEARN" → "THINK" → "SKETCH" → "PRODUCE" merah bergantian; "DESIGN" tidak pernah tertangkap merah.
- Hover "GET THE BOOK" (r4, BELUM): pill putih ber-outline merah dengan teks merah → pill merah solid dengan teks putih (colour swap).
- Marquee strip (r5, BELUM): strip terlihat dalam satu posisi yang jelas saja; tidak ada posisi kedua yang tertangkap dalam satu load.
- PDF slideshow (r6, BELUM): panah dan dot tidak diklik; tidak ada pergantian slide yang tertangkap.
- TOC accordion (r7, BELUM): baris tidak diklik; tidak ada ekspansi yang tertangkap.
- Tidak ada banner cookie dan tidak ada popup.
- Tidak ada animasi lain yang teramati.

### 8A. Tabel per-animasi

| No. | Pemicu | Elemen | Efek | Status | Durasi |
| --- | --- | --- | --- | --- | --- |
| 1 | Load | "Fieldnotes Systems:" dan "LEARN HOW TO DESIGN FONTS LIKE A PRO" | Saat load eyebrow pink pucat dan letterspacing sangat lebar dan headline utama tidak ada; di screenshot belakangan eyebrow rapat dan merah gelap dan headline hadir penuh | Terverifikasi | tidak tercatat |
| 2 | Scroll | Section merah penuh layar dengan "With" / "Fieldnotes Systems GUIDE" | Section tidak terlihat di hero, lalu memenuhi seluruh layar saat scroll berlanjut | BELUM | tidak tercatat |
| 3 | Scroll | Daftar sticky "LEARN / THINK / SKETCH / DESIGN / PRODUCE" | Langkah aktif berubah merah saat halaman buku di kanan bergulir — "LEARN" merah, lalu "THINK" merah, lalu "SKETCH" merah, lalu "PRODUCE" merah, di screenshot berurutan ("DESIGN" tidak pernah tertangkap merah) | Terverifikasi | 200 ms |
| 4 | Hover pada "GET THE BOOK" (2x) | Tombol pill header | Berubah dari pill putih ber-outline merah dengan teks merah menjadi pill merah solid dengan teks putih | BELUM | tidak tercatat |
| 5 | Otomatis | Strip marquee "ALL TIPS AND TRICKS TO DESIGN LIKE A PRO ● DESIGN FROM A TO Z ● FOR LATIN EXTENDED LANGUAGES ●" | Strip terlihat dalam satu posisi yang jelas saja; tidak ada posisi kedua yang tertangkap dalam satu load | BELUM | tidak tercatat |
| 6 | Klik pada "‹", "›" atau dot pagination | Slideshow "DIGITAL PDF" | Panah dan dot tidak diklik; tidak ada pergantian slide yang tertangkap | BELUM | tidak tercatat |
| 7 | Klik | Baris accordion "Introduction +", "Capital Letters +" dan sejenisnya | Baris tidak diklik; tidak ada ekspansi yang tertangkap | BELUM | tidak tercatat |

Terverifikasi: 2 animasi. BELUM: 5 animasi.

Catatan §8A r1: tidak ada fill detik — spring di kode (stiffness 400 / damping 80) tidak menyimpan durasi ms tetap, dan TIDAK ADA nilai letter-spacing di kode (tidak ada animasi `letterSpacing` di `page.mjs`/CSS). Bagian letterspacing dari baris ini tetap tidak-terpetakan; yang terpetakan = fade + slide-y. Stand-in build: hero fade 0,8 detik (lihat §11); durasi §8A r1 tetap 'tidak tercatat'.

## 9. ALUR

1. Load 1 homepage → header "Fieldnotes Systems" / "How To Design Fonts?" / "GET THE BOOK"; eyebrow "Fieldnotes Systems:" pink pucat dengan letterspacing lebar; headline utama belum ada.
2. Load yang sama, screenshot belakangan → eyebrow rapat merah gelap; headline "LEARN HOW TO DESIGN FONTS LIKE A PRO" hadir penuh.
3. Scroll → section merah penuh layar "With" / "Fieldnotes Systems GUIDE"; "EVER WANTED TO DESIGN YOUR OWN FONT?".
4. Scroll → strip marquee "● ALL TIPS AND TRICKS TO DESIGN LIKE A PRO ● DESIGN FROM A TO Z ● FOR LATIN EXTENDED LANG…" (terpotong di tepi kanan).
5. Scroll → "DESIGN FONTS STRAIGHT FROM THE Fieldnotes Systems." + "Become a Font Designer" + paragraf + "GET THE BOOK".
6. Scroll → "ALL YOU NEED TO KNOW TO DESIGN FONTS LIKE A PRO" + "OVER 10 YEARS OF EXPERTISE…"; diagram anatomi huruf.
7. Scroll → "LEARNING TYPE DESIGN HAS NEVER BEEN SO EASY" + paragraf; "LEARN HOW TO DESIGN PROFESSIONAL FONTS" + "Kern Like a Pro" + "GET THE BOOK".
8. Scroll → daftar sticky: "LEARN" merah, lalu "THINK" merah, lalu "SKETCH" merah, lalu "PRODUCE" merah ("DESIGN" tidak pernah tertangkap merah).
9. Klik "GET THE BOOK" di header → scroll ke anchor "#get-the-book", menampilkan "KICKSTART YOUR FONT DESIGN JOURNEY" dan slideshow "DIGITAL PDF" (panah dan dot tidak diklik).
10. Scroll → "GET THE Fieldnotes Systems" + paragraf; "TABLE OF CONTENTS" dengan baris accordion tertutup (tidak diklik).
11. Scroll → footer "PAYMENT METHODS" / "Fieldnotes Systems TYPE" / "WEBSITE" / "Made in Framer" / "Built and Designed by Paul" / "Back to Top ↑" / "©2023 Fieldnotes Systems Type" + monogram "B".
12. Reload → perilaku hero yang sama (eyebrow pink lebar → merah rapat, headline hadir belakangan).

## 10. RESPONSIF

- Hanya ukuran desktop yang teramati (viewport 1919×998). Tablet dan mobile: not verified.
- Tidak ada klaim responsif yang diuji.

## 11. YANG TIDAK ADA

- Tidak ada banner cookie dan tidak ada popup di halaman yang dikunjungi.
- Tidak ada halaman kedua sebagai halaman terpisah ("GET THE BOOK" = anchor #get-the-book di halaman yang sama).
- Tidak ada loader/preloader yang dibangun.
- STAND-IN (build memakai nilai ini; §8A tetap 'tidak tercatat'):
  - r1 hero fade 0,8 detik: build menganimasikan fade-in eyebrow + headline hero selama 0,8 detik saat load. Nilai ini stand-in, BUKAN nilai terukur — kode asli memakai spring (stiffness 400 / damping 80) tanpa durasi ms tetap, dan tidak ada nilai letter-spacing di kode. Build TIDAK menganimasikan letter-spacing (eyebrow ditampilkan rapat merah gelap, state akhir yang teramati).
- KOREKSI MEKANISME r2: teks "With / Fieldnotes Systems GUIDE" baked ke dalam file video teaser di situs asli, bukan teks DOM (0x di HTML/JS) — yang terukur di terminal hanyalah zoom container video (scale 1 → 1,1, spring 0,3 dtk). Di build, teks ditampilkan sebagai teks biasa seperti yang terlihat di screenshot, dan section merah dibangun statis tanpa zoom; §8A r2 tetap BELUM.
- Nilai terminal-only (TIDAK masuk §8A, tapi BOLEH dipakai di build sebagai transisi/animasi halus tanpa klaim §8A):
  - r2 red section: zoom container video scale 1 → 1,1, spring 0,3 dtk (terminal, TERPETAKAN) — TIDAK dipakai di build karena section dibangun statis; §8A r2 tetap BELUM.
  - r4 hover "GET THE BOOK": transisi 0 dtk (INSTAN, tanpa transisi waktu — terminal, TERPETAKAN) — build memakai hover swap putih→merah solid tanpa transisi; §8A r4 tetap BELUM, durasi "tidak tercatat".
  - r5 marquee: Ticker `speed: 100` (terminal, TERPETAKAN — satuan `%`, tanpa konversi ke detik absolut) — build menampilkan strip statis terpotong di tepi kanan seperti yang teramati; §8A r5 tetap BELUM.
  - r6 PDF slideshow: manual saja (`autoPlayControl: false`), spring stiffness 200 / damping 40 tanpa durasi ms tetap, tap panah 150 ms (terminal, TERPETAKAN) — build menampilkan slide pertama statis dengan panah dan dot data-dead; §8A r6 tetap BELUM.
  - r7 TOC accordion: spring stiffness 400 / damping 40 tanpa durasi ms tetap, ikon `+` rotate 45→0 (terminal, TERPETAKAN) — build menampilkan baris tertutup statis data-dead; §8A r7 tetap BELUM.
- Steps scroll-spy (r3, Terverifikasi, 200 ms): mekanisme scroll-spy terkonfirmasi untuk kelima anchor (#features, #think, #sketch, #design, #produce) — build menerapkan highlight merah ke kelima langkah, termasuk DESIGN, sesuai mekanisme. Dicatat apa adanya: DESIGN tidak pernah tertangkap merah di screenshot observasi (hanya LEARN → THINK → SKETCH → PRODUCE yang tertangkap merah).
- Tujuan klik "How To Design Fonts?", "GET IT NOW", link "here" pada "Physical product available (French) here", dan "Back to Top ↑": BELUM TERAMATI (tidak diklik) — dibangun data-dead.
- Tidak ada yang dibeli; tombol di luar anchor #get-the-book tidak dipakai.
- Tidak ada stand-in berangka lain di build ini.

## 12. YANG BELUM PASTI

- Hero letterspacing + fade-in (r1, Terverifikasi): durasi "tidak tercatat" di §8A — spring stiffness 400 / damping 80 tanpa durasi ms; letterspacing TIDAK ada di kode. Build memakai stand-in hero fade 0,8 detik (lihat §11).
- Red section reveal (r2, BELUM): scroll-driven, zoom tidak terverifikasi visual — durasi "tidak tercatat" di §8A. Teks "With / Fieldnotes Systems GUIDE" baked ke file video teaser, bukan DOM (lihat §11).
- Hover "GET THE BOOK" (r4, BELUM): durasi "tidak tercatat" di §8A.
- Marquee strip (r5, BELUM): tidak ada posisi kedua yang tertangkap — durasi "tidak tercatat" di §8A. Build statis.
- PDF slideshow (r6, BELUM): panah dan dot TIDAK diklik — build apa adanya (slide pertama statis, panah dan dot data-dead).
- TOC accordion (r7, BELUM): baris TIDAK diklik — build apa adanya (baris tertutup, data-dead).
- Entri table-of-contents di gambar (mis. "Disclaimer P.002" … "Choosing a Glyphset to Work With P.033") adalah teks di dalam gambar — dikutip apa adanya di §7.14 dan dibangun sebagai daftar teks.
- Gambar halaman buku lain (spread ligature, bezier paths, variable fonts, stroke endings) tidak memiliki teks headline lain yang terbaca di screenshot — dibangun sebagai placeholder bingkai abu-abu dengan cover merah, tanpa teks tambahan.
- Durasi / easing animasi lain: tidak tercatat.
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 30 Nov 2026 ~09:50 Makkah (cara Moy: curl homepage 1x dengan browser User-Agent, download CSS/JS situs, bedah python3). Homepage HTTP **200**, 460.876 B. Framer. CSS inline di `index.html` (249.336 karakter); JS situs di `page.mjs` (368.521 B) + `shared-lib.Dipnyc8E.mjs` (70.651 B) + `motion.BdT8iNFz.mjs`. Tidak ada `@keyframes`/transition CSS — animasi di JS.

- Font: `Nuances Condensed Black` (judul/step 88 px desktop / 72 px / 48 px), `Rules Bold`/`Rules Regular` (serif), `Inter`/`Inter Display`. Warna: merah `rgb(255,0,0)`/`#FF0000`, abu-abu step non-aktif `rgb(179,179,179)`, link `#09f`. Breakpoint: 810 px, 1200 px, 1440 px. `::selection { background: #FF0000 }`.

### Pemetaan §8A
- **r1 (hero letterspacing + fade-in) — TERPETAKAN (sebagian).** Eyebrow "Fieldnotes Systems:" effect `Ao`: dari `{opacity:.001, y:20}`; H1 effect `No`: dari `{opacity:.001, y:40}` → hadir; keduanya `transition ko = {damping:80, delay:.125, mass:1, stiffness:400, type:'spring'}`, pemicu `onMount`, `tokenization:'line'`, `startDelay: 0` (eyebrow) / **0,25 dtk** (H1). **Catatan: TIDAK ADA nilai letter-spacing di kode** (tidak ada animasi `letterSpacing` di `page.mjs`/CSS) — bagian letterspacing dari baris ini tetap tidak-terpetakan; yang terpetakan = fade + slide-y. Spring TIDAK dikonversi ke ms → §8A r1 durasi tetap 'tidak tercatat'; stand-in build hero fade 0,8 detik (lihat §11).
- **r2 (red section reveal/zoom) — TERPETAKAN (terminal).** Section `Hero Video` (teaser video, tepat setelah hero): `__framer__transformTargets` scale **1 → 1.1** (zoom), `__framer__transformTrigger: 'onInView'`, spring `{damping:80, delay:0, duration:.3, ease:[.44,0,.56,1], mass:1, stiffness:400}` = **0,3 dtk**. **Catatan: teks "With / Fieldnotes Systems GUIDE" TIDAK ADA sebagai teks DOM** (0x di HTML/JS) — teks itu baked ke dalam file video teaser (`framerusercontent.com/assets/4nIz1R4Wypauq1i3oh4IyiHvg.mp4`); yang terukur = zoom container video. Parent tetap BELUM (scroll-driven) — zoom 0,3 dtk TIDAK dipakai di build.
- **r3 (steps scroll-spy) — TERPETAKAN.** **Scroll-spy terkonfirmasi**: link anchor sticky (`#features`, `#think`, `#sketch`, `#design`, `#produce`) komponen `framer-F1659`, varian `On` (teks merah `#ff0000`) vs `Off` (teks abu-abu `rgb(179,179,179)`), hover → hitam `rgb(0,0,0)`; transisi varian `ta = {delay:0, duration:.2, ease:[.44,0,.56,1], type:'tween'}` = **200 ms**. Aktif mengikuti section yang sedang terlihat (Framer link-current/scroll-spy) → FILL §8A: **200 ms**.
- **r4 (hover "GET THE BOOK") — TERPETAKAN (terminal).** Komponen `Button / Large` (`framer-XQ9le`): varian hover `HTHCQ0PDS-hover`: `backgroundColor` putih → `rgb(255,0,0)` + teks merah → putih `rgb(255,255,255)`; transition `Nn = {duration:0, type:'tween'}` = **0 dtk (INSTAN, tanpa transisi waktu)**. Parent tetap BELUM (colour swap) — build hover instan tanpa transisi, §8A tetap 'tidak tercatat'.
- **r5 (marquee strip) — TERPETAKAN (terminal).** Komponen `Ticker$1`, instansi strip "ALL TIPS AND TRICKS TO DESIGN LIKE A PRO ● DESIGN FROM A TO Z ● …": **`speed: 100`** (satuan `%` per kontrol Framer; durasi = `|jarak|/speed × 1000 ms`, tanpa konversi absolut). Ticker kedua (speed 100 juga) = "Ticker Scroll with Book" (cover buku). Parent tetap BELUM — build statis.
- **r6 (PDF slideshow) — TERPETAKAN (terminal).** Slideshow `TUv9_sesk` (4 slide: Cover, Image 1–3, dots 1–4): `autoPlayControl: false` (**manual saja** — panah/dots/drag; interval 1,5 dtk tidak aktif), `transitionControl = {damping:40, delay:0, mass:1, stiffness:200, type:'spring'}` (spring — TANPA durasi ms tetap, jangan dikonversi); panah `whileTap: {scale:.9}`, `transition: {duration:.15}` = **150 ms** (tap, bukan transisi slide). Parent tetap BELUM — build statis.
- **r7 (TOC accordion rows) — TERPETAKAN (terminal).** Komponen `Accordion / Table of Contents` (`Wi`): varian `Desktop Open/Closed`, `Phone Open/Closed` (ikon `+` rotate 45→0); transition `nn = {damping:40, delay:0, mass:1, stiffness:400, type:'spring'}` (spring — TANPA durasi ms tetap). Parent tetap BELUM — build tertutup/statis.

### Catatan lain (terminal-only)
- Appear effect headings section (`y:80→0`, spring 0,3 dtk, delay 0/0,2 dtk, `onInView`); horizontal-scroll images `x: -2400`, spring 0,3 dtk; ticker buku speed 100.
