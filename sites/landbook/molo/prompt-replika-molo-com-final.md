# Prompt Replika 1:1 — Sable Goods Systems (sablegoodssystems.example)

Replika situs Sable Goods Systems (gabungan No. 302) secara 1:1 dari spesifikasi di bawah ini. Ikuti spesifikasi persis apa adanya: teks verbatim termasuk typo, warna dideskripsikan dengan kata-kata (jangan karang kode hex atau nama font), durasi animasi hanya yang terukur ("tidak tercatat" bila tidak terukur), jangan tambah elemen yang tidak ada di spesifikasi, jangan replika banner cookie/privasi atau pop-up (teksnya hanya ada di §12 spesifikasi). Nilai CSS terukur (durasi, easing, font, token warna) ada di section INSPEKSI TERMINAL di bawah — nilai itu berasal dari file CSS situs, bukan karangan.

---
# Spesifikasi Replika 1:1 — Sable Goods Systems (sablegoodssystems.example)

- Nomor gabungan: 302 (DPS-500 #102)
- Sumber: Landbook
- Jenis: E-commerce / Fashion (pakaian anak)
- URL: https://sablegoodssystems.example (dialihkan ke https://sablegoodssystems.example)
- Diobservasi live: Jumat 27 November 2026, sekitar 18:48–19:01 Asia/Riyadh (batch 21). Homepage dimuat 2×, di-scroll penuh atas-bawah, hover 2× pada elemen kunci, satu halaman kedua dibuka.
- Status: hidup, tidak butuh login.

## 1. Identitas

- Nama situs: Sable Goods Systems
- Deskripsi: merek fashion anak; koleksi ski, pakaian anak laki-laki dan perempuan, dan panduan skiwear.
- Bahasa tampilan: Inggris. Mata uang tampilan: euro ("EN / EUR" di footer).

## 2. Peta Situs

- Homepage: https://sablegoodssystems.example (dialihkan ke https://sablegoodssystems.example)
- Halaman kedua yang dibuka: Skiwear Guide — https://sablegoodssystems.example
- Navigasi header: "TEEN" / "JUNIOR" / "BABY & TODDLER" / "ABOUT"; "LOGIN" / "Search" / "Favourites 00" / "Cart 00".

## 3. Header & Navigasi

- Ticker atas (berulang di sepanjang bar): "Extra 25% off all discounted items* with code BLACKWEEK25".
- Header: "TEEN" / "JUNIOR" / "BABY & TODDLER" / "ABOUT"; kanan "LOGIN" / "Search" / "Favourites 00" / "Cart 00".
- Batasan akibat panel cookie yang dibiarkan terbuka: panel itu adalah overlay modal. Panel memblokir scroll halaman (percobaan scroll berulang, PageDown dan End hanya menggerakkan halaman sekitar satu layar — hero ditambah awal Skiwear Guide), memblokir hover pada TEEN / JUNIOR / ABOUT (2× masing-masing, ditolak sebagai "covered") dan memblokir klik "Next Slide" pada carousel (ditolak sebagai "covered"). Bagian di bawah hero karena itu didokumentasi dari konten halaman, bukan dari scroll visual.

## 4. Hero

- Hero berupa satu foto hitam-putih lebar — anak-anak melompat sambil memegang papan putih besar bertuliskan "Black Week" / "Sable Goods Systems" — dengan teks "SAVE UP TO 50% + 25% EXTRA*" / "EXPLORE THE FULL SELECTION NOW »" dan penghitung "1 / 5" dengan "Previous Slide" / "Next Slide".
- Latar: hitam, putih, dan abu-abu pucat; huruf kapital kecil biasa bergaya mesin tik.

## 5. Bagian Homepage

- Bagian di bawah hero didokumentasi dari konten halaman (scroll visual terblokir panel cookie — lihat §3 dan §11).
- "SKIWEAR GUIDE" / "LEARN MORE" / "Our ski collection is designed for active kids and long days in the snow, combining technical featur..." (terpotong).
- "NEW ARRIVALS: CLOTHING" / "EXPLORE NOW" / "The winter is made for layering. Mix soft knits, lightweight jackets and cosy textures to create loo..." (terpotong).
- "BOYS CLOTHING" / "SHOP NOW".
- "FLECE JACKETS" (dieja "FLECE" sebagaimana ditampilkan) / "SHOP NOW".
- "SNOWSUITS FOR WINTER" / "SEE THE FULL SELECTION".
- "GIRLS CLOTHING" / "SHOP NOW".
- "JEANS GUIDE" / "EXPLORE NOW".
- "OUTERWEAR: GIRLS" / "OUTERWEAR: BOYS".
- Urutan dan isi lengkap bagian-bagian lain di luar yang tercatat di atas tidak terverifikasi.

## 6. Produk

- Contoh produk, verbatim:
  - "HANSINE PRO SKI JACKET FROM €376.00"
  - "JUMP PRO SKI PANTS FROM €278.00"
  - "HUX SNOWSUIT FROM €411.00"
  - "KEILO WOOL BEANIE €62.00"
  - "RIHANNA WOOL T-SHIRT FROM 93.00€83.70" (angka pertama sebagaimana ditampilkan, tanpa simbol mata uang atau spasi).

## 7. Footer

- "HELP" / "TERMS AND CONDITIONS" / "PRIVACY POLICY" / "FAQ" / "CONTACT" / "CHRISTMAS SHOPPING" / "RIGHT OF WITHDRAWAL" / "EU LEGAL GUARANTEE NOTICE" / "COOKIE SETTINGS".
- "ABOUT" / "OUR STORY" / "RESPONSIBILITY" / "STORE FINDER" / "ONLINE PARTNERS".
- "FOLLOW US" / "INSTAGRAM".
- "JOIN OUR NEWSLETTER AND ENJOY 10% OFF YOUR FIRST ORDER*. STAY UPDATED ON COLLECTION LAUNCHES, LATEST" (terpotong).
- "EN / EUR"; "© Sable Goods Systems 2026".

## 8. Animasi & Interaksi

- Satu-satunya animasi yang terverifikasi adalah ticker pengumuman atas yang teksnya bergerak ke kiri secara terus-menerus (posisinya bergeser antar tangkapan layar).
- Foto hero yang tampak buram lalu tajam pada muat pertama adalah efek pemuatan gambar, bukan gerakan.
- Carousel hero (5 slide, penghitung "1 / 5") belum teramati — klik "Next Slide" tertutup overlay cookie.
- Menu hover navigasi header (TEEN / JUNIOR / ABOUT) belum teramati — hover tertutup overlay cookie.
- Carousel produk (PREVIOUS / NEXT) di bagian-bagian homepage belum teramati.
- Scroll halaman hanya bergerak sekitar satu layar selama panel cookie terbuka — bukan animasi.
- Tidak ada durasi animasi yang terukur — semua durasi "tidak tercatat".

### 8A. Tabel Per-Animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Ticker pengumuman atas, teks bergerak ke kiri terus-menerus | Otomatis, bar atas, semua halaman | Terverifikasi | tidak tercatat |
| 2 | Foto hero, buram lalu tajam | Muat pertama | BELUM TERAMATI (efek pemuatan gambar, bukan gerakan) | tidak tercatat |
| 3 | Carousel hero, 5 slide, penghitung "1 / 5" | Tombol "Next Slide", hero | BELUM TERAMATI (klik tertutup overlay cookie, belum teramati) | tidak tercatat |
| 4 | Menu hover navigasi header TEEN / JUNIOR / ABOUT | Hover 2× masing-masing | BELUM TERAMATI (hover tertutup overlay cookie, belum teramati) | tidak tercatat |
| 5 | Carousel produk (PREVIOUS / NEXT) | Bagian-bagian homepage | BELUM TERAMATI (belum teramati) | tidak tercatat |
| 6 | Scroll halaman | Scroll / PageDown / End | BELUM TERAMATI (hanya sekitar satu layar bergerak saat panel cookie terbuka; bukan animasi) | tidak tercatat |

Terdokumentasi: 1 (No. 1). Belum teramati: 5 (No. 2, 3, 4, 5, 6).

## 9. Warna & Tipografi

- Latar: hitam, putih, dan abu-abu pucat. Huruf: huruf kapital kecil biasa bergaya mesin tik.
- Warna dideskripsikan dengan kata-kata di sini; nilai terukur dari stylesheet (kode hex dan nama font) ada di section INSPEKSI TERMINAL pada prompt final — nilai itu berasal dari file CSS situs, bukan karangan.

## 10. Halaman Kedua — Skiwear Guide

- URL: https://sablegoodssystems.example
- "READY FOR THE SLOPES?" / "LEARN MORE ABOUT THE TECHNICAL FEATURES" dengan tombol "+": "EXCEPTIONALLY WATERPROOF" / "HIGHLY BREATHABLE" / "MAXIMUM WARMTH" / "OUTSTANDING DURABILITY".
- "With a 20,000 mm water column rating, 20,000 g/m²/24h breathability, and taped seams for added prote..." (terpotong).
- Carousel: "SKI JACKETS" / "SKI PANTS" / "BASE & MID-LAYERS" / "SKI ACCESSORIES".
- "Designed for temperatures as low as -20°C to 25°C, depending on the style Sable Goods Systems's insulated skiwear c..." (terpotong).
- Harga €32.00–€411.00 (mis. "SUSPENSKI €32.00", "ALPINE SKI JACKET FROM €340.00").

## 11. Responsif & Batasan

- Hanya ukuran desktop yang diobservasi; tampilan lain (tablet/mobile) tidak terverifikasi.
- Panel cookie dibiarkan terbuka dan tidak disentuh selama observasi; panel itu memblokir scroll (hanya sekitar satu layar bergerak), hover pada TEEN / JUNIOR / ABOUT, dan klik "Next Slide". Bagian di bawah hero didokumentasi dari konten halaman, bukan dari scroll visual; hover di sana JUJUR tidak terverifikasi.
- Tidak ada formulir yang diisi, tidak ada login yang dicoba.
- Semua foto hero dan foto produk direplika sebagai placeholder berlabel (tidak ada gambar asli yang dipakai).

## 12. Catatan — Tidak Terverifikasi / Hanya §12

- Pemberitahuan sambutan (muncul saat scroll): "WELCOME!" / "We noticed you may be in Saudi Arabia. We currently don't ship to your country, you can continue bro..." (terpotong sebagaimana ditampilkan) / tombol "STAY ON GLOBAL". Klik tombol itu ditolak ("covered"); Escape menghapus pemberitahuan dan browser berpindah ke /global. Pemberitahuan ini TIDAK direplika di build.
- Banner cookie (panel hitam, kanan bawah, dibiarkan terlihat, tidak disentuh). Teks verbatim: "YOU CONTROL YOUR DATA" / "We and our business partners use technologies, including cookies, to collect information about you for various purposes, including:" / "Statistical, Marketing" / "By clicking 'Accept', you give your consent for all these purposes. You can also choose to specify the purposes you consent to by ticking the checkbox next to the purpose and clicking 'Save settings'." / "You may withdraw your consent at any time by clicking the small icon at the bottom left corner of the website." / "You can read more about how we use cookies and other technologies and how we collect and process personal data by clicking the link." / "READ MORE ABOUT COOKIES" / "GOOGLE PRIVACY POLICY" / "SHOW DETAILS" / "DECLINE ALL" / "ACCEPT ALL" / "NECESSARY" / "STATISTICAL" / "MARKETING" / "Powered By: Cookie Information". Banner ini TIDAK direplika di build.
- Teks footer newsletter "JOIN OUR NEWSLETTER AND ENJOY 10% OFF YOUR FIRST ORDER*. STAY UPDATED ON COLLECTION LAUNCHES, LATEST" terpotong di data halaman; lanjutannya tidak dilengkapi.
- Foto hero dan foto produk tampil sebagai placeholder berlabel pada build.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://sablegoodssystems.example — dicek terminal 27 Nov 2026, homepage 933.583 byte, CSS 7 file, total 337.986 karakter.
- Font: `font-family` tersering: `var(--font-family-mono)` (240x), `var(--font-family-display)` (47x), `var(--font-family-text)` (7x). Definisi token (di CSS): `--font-family-mono: var(--font-simon), "IBM Plex Mono", "SF Mono", "Menlo", "Consolas", "Liberation Mono", monospace`; `--font-family-text: var(--font-text), "Helvetica Neue Medium", sans-serif`; `--font-family-display: var(--font-display), "Helvetica Neue Medium", sans-serif`. @font-face: `text`, `display`, `simon` (+ varian `Fallback`). File font di CSS: `text-s.p.1159a9r1_w73g.woff`, `display-s.p.0rdhs__r.t-bg.woff`, `SimonMono_Regular-s.p.0m~2kd4uy5c6v.woff` (format `.woff`, bukan `.woff2`). Nama file font `*_Variable*.woff2`: tidak tercatat.
- Warna token: `--ds-...` / `--v0-...` / `--default-transition-duration`: tidak tercatat. Hex tersering (gabungan): #fff (17x), #0000 (4x), #404040, #18181880, #000, #c1242f, #0c9055, #303030, #d32f2f, #eee, #fbfbfb5e. Token lain yang terukur: `--border-radius: .2rem`; `--easeOutQuart: cubic-bezier(.165, .84, .44, 1)`.
- Prompt box / elemen utama: `style="..."` ada 95x di homepage, 0 mengandung `transition`. H1: tidak tercatat (0x `<h1>`; `<h2>` 5x, contoh: "SAVE UP TO 30% + 25% EXTRA*", "Explore our newest skiwear collection now"). Class container Tailwind (`max-w-[...]`, `grid-cols-*`, `px-*`): tidak tercatat — layout memakai CSS Modules (`…__container`, mis. `ResponsiveMedia-…__container`, `FooterLinks-…__container`).
- Durasi & easing:
  | Elemen / konteks | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Transisi opacity umum | .2s | tidak tercatat | gabungan CSS (7x) |
  | Transisi background-color / border-color | .15s | tidak tercatat | gabungan CSS |
  | Transisi accordion (slideDown/slideUp) | .3s | cubic-bezier(.77,0,.175,1) | gabungan CSS |
  | Transisi `all` umum | .2s / .4s | tidak tercatat / var(--easeOutQuart) | gabungan CSS |
  | Transisi opacity lain | 1s / .12s / .2s | tidak tercatat / linear / ease-in-out | gabungan CSS |
  | Transisi height / width | .3s | tidak tercatat | gabungan CSS |
  | `spin` (RevalidateButton, VoucherTemplate) | 1s | linear, infinite | gabungan CSS |
  | Accordion slideDown / slideUp | .3s | cubic-bezier(.77,0,.175,1) | gabungan CSS |
  | `rotate-spinner` (Checkout) | .8s | linear, infinite | gabungan CSS |
  | Easing tersering (gabungan) | — | ease 2x, ease-in 2x, ease-in-out 2x, ease-out 0x, linear 12x; cubic-bezier(.77,0,.175,1) 3x, cubic-bezier(.165, .84, .44, 1) 1x | gabungan 7 file CSS |
  | Catatan | `transition: background-color 100000s ease-in-out` (1x) adalah pola anti-autofill browser, bukan animasi UI | | |
- Layout & mobile: breakpoint `@media (min-width: …)`: 1025px (60x), 768px (10x); `(max-width: …)`: 1024px (242x), 768px (3x), 1250px (1x) — ambang utama tablet/desktop di 1024/1025px. `border-radius` tersering: .2rem (6x, = `--border-radius`), 2px (4x), 1px (3x), 0 (3x). `font-size` tersering: 1.1rem (177x), 2.4rem (26x), 1rem (16x), 4rem (13x). Class HP/tablet/desktop (`px-4` vs `md:px-6`, `grid-cols-1` vs `md:2` vs `lg:3`): tidak tercatat (bukan Tailwind; responsif via `@media max-width:1024px` / `min-width:1025px`).
- Yang BELUM TERAMATI: nilai hex/token warna lengkap (CSS memakai variabel yang sebagian didefinisikan di luar file yang diunduh / inline); durasi animasi hero/slider spesifik (hanya pola umum di atas yang tercatat); tidak ada H1 di homepage mentah.

---

## GENERATION PROMPT

Bangun replika 1:1 situs Sable Goods Systems sebagai satu file `index.html` mandiri (CSS/JS inline, tanpa aset eksternal, tanpa gambar/video/audio) dari spesifikasi di atas. Tampilkan homepage desktop (ticker pengumuman atas yang teksnya bergerak ke kiri secara terus-menerus — kecepatan marquee adalah placeholder implementasi karena durasi asli "tidak tercatat" — header hitam-putih, hero foto hitam-putih sebagai placeholder berlabel dengan teks "SAVE UP TO 50% + 25% EXTRA*" / "EXPLORE THE FULL SELECTION NOW »" dan penghitung "1 / 5" dengan "Previous Slide" / "Next Slide", bagian-bagian SKIWEAR GUIDE / NEW ARRIVALS / BOYS CLOTHING / FLECE JACKETS / SNOWSUITS FOR WINTER / GIRLS CLOTHING / JEANS GUIDE / OUTERWEAR, contoh produk, footer lengkap) dan halaman kedua Skiwear Guide sebagai view terpisah dalam file yang sama (tautan navigasi memakai `data-dead`). Semua teks verbatim dari spesifikasi, termasuk typo "FLECE JACKETS" dan "RIHANNA WOOL T-SHIRT FROM 93.00€83.70"; huruf kapital ditulis persis huruf besar (jangan pakai CSS text-transform). Semua foto berupa panel placeholder berlabel. Satu-satunya animasi di build adalah ticker pengumuman; carousel hero dan carousel produk tampil tetapi inert (perilaku slide belum teramati); hover navigasi statis (belum teramati). Jangan replika banner cookie atau pemberitahuan sambutan. Jangan tambah elemen yang tidak ada di spesifikasi. Warna memakai nama warna CSS deskriptif (bukan kode hex); font memakai keluarga generik sans-serif.
