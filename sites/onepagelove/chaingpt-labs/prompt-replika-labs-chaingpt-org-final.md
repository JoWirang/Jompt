# Prompt Replika 1:1 — Primer Lab Plus Labs — https://primerlabplus.example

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
9. Halaman kedua internal (Residency Program) didokumentasikan di §9 dan dibangun di build sebagai view kedua (klik "Residency Program"; klik kembali ke homepage).

# Spesifikasi Replika 1:1 — Primer Lab Plus Labs — https://primerlabplus.example

Gabungan No. 558 (DPS #358, batch 72 DPS, OnePageLove). Diobservasi live 28 Nov 2026 ~04:37–04:47 Makkah, browser cloud Env 1, desktop, homepage dimuat 2×, di-scroll penuh atas–bawah, hover 2× pada tombol "APPLY NOW", satu halaman kedua dibuka (Residency Program, internal). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Panel cookie kecil di kanan bawah, TIDAK menutupi halaman, TIDAK diklik.

## 1. Identitas

- Nama situs: Primer Lab Plus
- URL: https://primerlabplus.example
- Jenis: situs program akselerator / inkubator Web3 (fund, incubate, accelerate), satu homepage panjang + halaman kedua Residency Program internal.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate.

## 2. Struktur

- Halaman oranye terang dengan teks putih dan teks oranye pucat.
- Bilah atas: logo di kiri, tautan "Our Programs" / "Portfolio" / "Media" / "Reviews" / "Team" / "FAQ" / "Blog", tombol "APPLY NOW" di kanan atas.
- Hero: baris kecil "BACKING TOMORROW" di atas robot 3D putih, dengan huruf raksasa yang sama di belakang robot dan sebagian tersembunyi oleh robot.
- Di bawah hero: baris statistik, kartu Our Programs, carousel Incubations, grid Portfolio, strip logo media, testimoni, grid tim, daftar FAQ, kartu blog, call-to-action penutup, footer dengan huruf raksasa "LABS".
- Urutan halaman: bilah atas — hero — statistik — Our Programs — Incubations — Portfolio — In The Media — testimoni — Meet The Team — FAQ — From Our Blog — call-to-action — footer.

## 3. Warna

- Latar halaman oranye terang; teks putih dan teks oranye pucat.
- Huruf raksasa di hero berwarna oranye pucat di atas latar oranye.
- Foto-foto hitam-putih.
- Robot hero berwarna putih.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Kata-kata besar memakai huruf display blok / pixelated, misalnya "PORTFOLIO".
- Isi memakai huruf kecil bergaya mesin ketik.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Satu kolom penuh lebar; hero terpusat dengan robot di tengah.
- Baris statistik tiga kolom.
- Kartu Our Programs sebaris.
- Grid Portfolio beberapa kolom.
- Strip logo media sebaris.
- Daftar FAQ satu kolom.
- Kartu blog sebaris.
- Footer dengan huruf raksasa "LABS".

## 6. Komponen

- Tombol "APPLY NOW" (bergaris luar, kanan atas).
- Kartu program: "Incubation" / "Grants" / "Residency Program" / "Primer Lab Plus Pad".
- Carousel Incubations dengan label "INCUBATIONS 25".
- Grid Portfolio dengan label "All Projects 14".
- Daftar FAQ (5 pertanyaan).
- Kartu blog (3 judul).
- Call-to-action penutup "READY TO SCALE YOUR WEB3 PROJECT?".

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Bilah atas: "Our Programs" / "Portfolio" / "Media" / "Reviews" / "Team" / "FAQ" / "Blog" / "APPLY NOW"
- Hero (baris kecil, terbaca penuh): "BACKING TOMORROW" / "FUND, INCUBATE, AND ACCELERATE WEB3 PROJECTS WITH THE WORLD'S LARGEST AI-POWERED CRYPTO COMMUNITY"
- Statistik: "$1B+ COMMUNITY RAISED" / "$250M+ ASSETS UNDER MANAGEMENT" / "$46M+ INVESTED IN 100+ PROJECTS"
- "OUR PROGRAMS" — "Incubation" / "Grants" / "Residency Program" / "Primer Lab Plus Pad"
- "INCUBATIONS 25" — "Discover the projects we incubate and accelerate."
- "PORTFOLIO" — "All Projects 14"
- "IN THE MEDIA" — "Crypto Daily" / "Cointelegraph" / "Decrypt" / "CoinMarketCap" / "Bitcoin.com" / "BeInCrypto" / "Yahoo Finance" / "CryptoPotato" / "U.Today" / "CoinGape" / "Crypto News Flash"
- "MEET THE TEAM"
- "FREQUENTLY ASKED QUESTIONS" — "How can I submit my project for review?" / "What types of projects does Primer Lab Plus Labs support?" / "What kind of funding can I expect?" / "Do you offer support after the initial funding?" / "How can I become a partner or collaborator?"
- "FROM OUR BLOG" — "Primer Lab Plus Labs x Bracket: Advancing Liquid Staking and DeFi Adoption" / "Primer Lab Plus Labs partners with Grayscale's $SPLAT to power the world's first AI agent" / "Primer Lab Plus Labs and Doma Protocol Partner to Bring Real-Time Liquidity and DeFi Access to Tokenized Domains"
- "READY TO SCALE YOUR WEB3 PROJECT?" — "From first pitch to fully launched — our team works side by side with founders to turn bold ideas into category-leading products."
- Footer: "© 2025" / "ALL RIGHTS RESERVED BY primerlabplus.example."

## 8. Animasi

- Load: layar oranye dengan logo hitam dulu, lalu konten hero muncul — ini pemuatan, bukan gerakan terverifikasi.
- Scroll: seksi masuk pandangan secara normal; robot hero tidak berubah posisi antar screenshot.
- Hover 2× pada "APPLY NOW": tombol tetap bergaris luar; tidak ada perubahan fill yang terlihat di screenshot.
- Reload: hero sama seperti load pertama.
- Tidak ada durasi animasi yang terukur dari observasi browser — semua durasi "tidak tercatat".

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Status | Durasi / Easing | Keterangan |
| 1 | Load — seluruh halaman | BELUM TERAMATI | tidak tercatat | Layar oranye + logo dulu, lalu hero muncul; ini pemuatan, bukan gerakan terverifikasi |
| 2 | Scroll — seksi halaman dan robot hero | BELUM TERAMATI | tidak tercatat | Seksi masuk pandangan normal; robot tidak berubah posisi antar screenshot |
| 3 | Hover — tombol "APPLY NOW" | BELUM TERAMATI | tidak tercatat | Di-hover 2×; tidak ada perubahan fill yang terlihat |
| 4 | Reload — hero | BELUM TERAMATI | tidak tercatat | Sama seperti load pertama |

Terverifikasi: 0 animasi. Belum teramati: 4 animasi.

## 9. Halaman kedua

- Residency Program — internal: https://primerlabplus.example
- H1: "WE BACK BUILDERS"
- Teks verbatim yang terlihat:
  - "A CURATED, HIGH-TOUCH RESIDENCY DESIGNED TO TAKE WEB3 TEAMS FROM EARLY TRACTION TO FULLY LAUNCH-READY, WITH HANDS-ON SUPPORT ACROSS PRODUCT, TOKENOMICS, FUNDRAISING, AND GO-TO-MARKET."
  - "APPLY FOR RESIDENCY" / "LEARN MORE"
  - "Hands-on support" — "a team in the work with you, not watching from the sidelines."
  - "Real network access" — "the connections that actually open doors, not a contact list."
  - "Customized growth plan" — "a plan built around where your project is and where it's going."
- Tidak ada panel cookie yang terlihat di screenshot halaman Residency.
- Halaman kedua ini dibangun di build sebagai view kedua (klik "Residency Program" di kartu Our Programs; klik logo / tautan kembali ke homepage).

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Hero: baris kecil "BACKING TOMORROW" terbaca penuh dan dibangun; huruf raksasa yang sama di belakang robot sebagian tersembunyi oleh robot — huruf raksasa itu TIDAK dilengkapi dan TIDAK dibangun (hanya dicatat di sini dan di §12).
- Panel cookie kecil di kanan bawah TIDAK diklik dan TIDAK dibangun; pada load kedua panel itu sempat menutupi sebagian satu kartu programme — keadaan tertutup sebagian itu tidak direplika.
- Robot hero memakai placeholder berlabel "[Foto] Robot 3D putih ..." — bukan gambar asli.
- Foto-foto hitam-putih dan gambar kartu memakai placeholder berlabel — bukan foto asli.
- Marquee: nilai marquee 50s / textMoving 25s (inline) vs 10s (eksternal) ada di CSS terminal, TAPI itu selector BERBEDA dan marquee BUKAN baris §8A situs ini — semua nilai marquee tetap terminal-only, jangan dicampur dan jangan ditambahkan sebagai baris §8A baru.
- Kandidat load terminal: `#line` grow 1s + `#zero` appear 0.2s — elemen `#line`/`#zero` tidak terkonfirmasi sebagai layar loading oranye/logo hero, jadi TIDAK dipetakan ke §8A; §8A baris 1 tetap "tidak tercatat".
- Tidak ada kontradiksi internal yang ditemukan antara laporan observasi dan cross-check curl (homepage HTTP 200, 286.714 byte; "Primer Lab Plus" 32× di HTML mentah).

## 12. Yang TIDAK direplika / tidak teramati

- Panel cookie: "We use third-party cookies to personalize content, ads, and analyze website traffic." / "ACCEPT" / "REJECT" — panel kecil kanan-bawah, TIDAK diklik, TIDAK dibangun.
- Huruf raksasa "BACKING TOMORROW" di belakang robot: sebagian tersembunyi oleh robot, tidak dilengkapi, tidak dibangun.
- Nama-nama anggota tim: terlalu kecil dibaca di screenshot, tidak dikutip — tidak dibangun (bagian "MEET THE TEAM" dibangun sebagai judul + placeholder kartu tanpa nama).
- Kata-kata testimoni: terpotong di tepi kartu, tidak dikutip lengkap — tidak dibangun sebagai teks lengkap (bagian testimoni dibangun sebagai judul bagian + placeholder kartu tanpa kutipan yang dikarang).
- Keadaan layar oranye saat load (sebelum hero muncul): pemuatan, tidak direplika.
- Tidak ada video yang terlihat memutar; tidak ada yang dibangun.
## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 28 Nov 2026 ~05:00 Makkah (cara Moy: curl homepage + unduh CSS + bedah python3). Homepage HTTP 200, 286.714 byte. CSS: 2/2 file eksternal — `chaingpt-labs.webflow.shared.2312eebc5.css` (244.068 byte, Webflow) + `swiper-bundle.min.css` (18.454 byte, Swiper 11) — ditambah 12 blok `<style>` inline di homepage (terbesar 22.392 karakter) yang mendefinisikan keyframes `marquee`, `textMoving`, `grow`, `appear`, `move`.

- Keyframes: eksternal hanya `spin`; inline: `marquee` (translateX 0 → -100%), `textMoving` (translate -100%), `grow` (translateY → 0), `appear` (opacity → 1), `move` (translate/rotate/scale + opacity, untuk `.bubble`).
- Durasi/easing terukur — marquee/hero (inline `<style>`):
  - `.marquee-animation-start.hero-marquee:not(.js-version)` — `animation: marquee 50s linear infinite`.
  - `.marquee-heading-text` — `animation: textMoving 25s linear infinite` (ada juga baris komentar `/* animation: textMoving 25s linear infinite; */` di blok yang sama — nilai aktif 25s tercatat dari deklarasi non-komentar).
  - `.port-hero-title` (CSS eksternal) — `animation: 10s linear infinite textMoving` — perhatian: dua durasi textMoving berbeda untuk selector berbeda (10s vs 25s), keduanya terukur, jangan dicampur.
- Durasi/easing terukur — load (inline `<style>`):
  - `#line::after` — `animation: grow 1s forwards`, dengan `animation-delay` per baris: 1.3s / 0.6s / 0.8s / 0.9s / 1.1s.
  - `#zero1, #zero2, #zero3` — `animation: appear 0.2s forwards`, delay 0.5s / 0.6s / 0.7s.
  - `#cookie-consent-banner` — `transition: opacity 0.5s ease-in-out`.
- Durasi/easing terukur — lain (eksternal + inline):
  - `.button-primary` — `transition-duration: .3s` (ease); `.button-outline` / `.button-outline-text` — `.3s`; `.header-menu-link-dekor` — `opacity .3s, transform .3s cubic-bezier(.455, .03, .515, .955)`; `.nav-current-indicator` — `opacity .5s`; `.team-card-popup` — `.4s`; `.view-bio` — `all .3s`, `.view-bio.vb-close` — `all .5s`, `.view-bio-icon` — `transform .5s`; `.accordion-button` — `.3s`, `.accordion-button-frame` — `.2s`; `.product-menu-icon-wrapper` / `.product-menu-icon-dot` — `transform .2s`; `.product-menu-link-text` — `opacity .2s`; `.portfolio-link` — `filter .3s, background-color .2s`.
  - `.item-arrow--hover-out / --hover-in` — `transition: translate .3s linear` (dan `.2s linear 0.3s`); `#blog-feature-image` / `#blog-slide-arrow` — `transition: transform 0.3s ease`.
  - `.bubble` — `animation: move infinite` — durasi tidak tercantum di shorthand, tidak tercatat.
  - Swiper: `.swiper-lazy-preloader` — `swiper-preloader-spin 1s infinite linear`; `.swiper-pagination` — `.3s opacity`; pagination bullet — `.2s transform, .2s right`. Scroll-snap hanya di Swiper (`scroll-snap-type: x/y mandatory`, `scroll-snap-align`), bukan di layout halaman.
  - Webflow lightbox: `.w-lightbox-spinner` — `.8s linear infinite spin`.
- Font: display `LabsAmiga` (sans-serif); body/typewriter `RobotoMono` + `RobotoMonoBold` (keduanya @font-face).
- Warna token (variabel CSS): `--orange: #ff7120`, `--dark: #0e0e0e`, `--darklighter: #1b1b1b`, `--light: #f6f6f6`, `--lightgrey: #e4e4e4`, `--grey: #9e9e9e`, `--darkgrey: #848484`, `--lightergrey: #bebebe`; `::selection { background: #FF7120; color: #000000 }`.
- Breakpoint: `@media screen and (max-width: 479px / 767px / 991px)`, `@media screen and (min-width: 1280px / 1440px / 1920px)`.
- Border-radius: `8px`, `50%`, `.375rem`, `14px 3px 16px`, `2px`.
- Ukuran teks: H1 `.marquee-heading` — `font-size: 21vh`, `line-height: 89%`, font LabsAmiga; `.port-hero-title` — `font-size: 7.875rem`, `line-height: 80%`; ukuran variabel: `--14px-size`, `--12px-size`, `--16px-size`, `--18px-size`.
- Class H1/container/grid: H1 `<h1 class="marquee-heading">` — "BACKING" / "TOMORROW" (huruf raksasa). `.container { max-width: 100%; padding-left/right: 2.75rem }`; grid: `.datagrid`, `.marquee-content` (flex), `.hero-marquee` (flex).
- Inline style relevan: blok inline berisi seluruh keyframes marquee/textMoving/grow/appear/move + transisi cookie banner di atas; `#cookie-consent-banner.show` ada sebagai state.
- CATATAN PEMETAAN §8A (0/4): (1) load — layar oranye + logo dulu, lalu hero muncul → kandidat, belum dipetakan: `#line::after` `grow 1s forwards` (delay 0.6–1.3s) dan `#zero1–3` `appear 0.2s forwards` (delay 0.5–0.7s) adalah satu-satunya animasi load terukur, tapi elemen `#line`/`#zero` tidak terkonfirmasi sebagai layar loading oranye/logo hero — kemungkinan cocok, belum yakin. (2) scroll — seksi masuk pandangan normal, robot tidak berubah posisi → kandidat, belum dipetakan: marquee hero memang bergerak terus (`marquee 50s linear infinite`, `textMoving 25s` / `10s`) — itu gerakan horizontal marquee di belakang robot, bukan animasi scroll; tidak ada animasi scroll/robot di CSS. Nilai marquee tidak menjelaskan item scroll ini. (3) hover "APPLY NOW" — tidak ada perubahan fill → kandidat, belum dipetakan: `.button-primary` punya `transition-duration: .3s` (ease, properti opacity) dan `.button-outline` `.3s` — kemungkinan besar tombol APPLY NOW memakai salah satunya, tapi class tombol itu tidak terverifikasi di HTML dalam inspeksi ini, jadi belum dipetakan. (4) reload — sama → tidak ada kandidat.
