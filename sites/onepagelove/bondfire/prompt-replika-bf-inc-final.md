# Prompt Replika 1:1 — Index Weekly 25 — https://indexweekly25.example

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
9. Halaman kedua internal (case study Le Labo) didokumentasikan di §9 dan dibangun di build sebagai view kedua (klik "051_LE LABO"; klik kembali ke homepage).

# Spesifikasi Replika 1:1 — Index Weekly 25 — https://indexweekly25.example

Gabungan No. 559 (DPS #359, batch 72 DPS, OnePageLove). Diobservasi live 28 Nov 2026 ~04:37–04:47 Makkah, browser cloud Env 1, desktop, homepage dimuat 2×, di-scroll penuh atas–bawah, hover 2× pada baris study (Le Labo), satu halaman kedua dibuka (case study Le Labo, internal). Teks HANYA dari screenshot (bukan page data). Form inquiry TIDAK diisi, tidak ada login.

## 1. Identitas

- Nama situs: Index Weekly 25
- URL: https://indexweekly25.example (dari https://indexweekly25.example)
- Jenis: situs studio desain dan teknologi multidisiplin yang fokus pada beauty, satu homepage panjang + halaman kedua case study internal.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie modal yang terlihat.

## 2. Struktur

- Halaman putih polos dengan teks hitam bergaya mesin ketik.
- Kolom nav vertikal di kiri ("Top", "Studies", "Clients", "Programs", "About", "Contact") dan logo bundar "BF" di kanan.
- Hero: headline dan intro rata kiri.
- Di bawah hero: indeks Studies/Clients bernomor panjang, daftar Programs, paragraf About, detail Contact dan form inquiry, readout kecil di kanan bawah.
- Urutan halaman: hero — Studies/Clients — Programs — About — Contact (form inquiry) — footer readout.

## 3. Warna

- Latar putih polos; teks hitam.
- Garis dan kotak tipis hitam.
- Foto-foto produk kecil hitam-putih / abu-abu.
- Satu tombol bundar oranye terang ("Submit Inquiry").
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Seluruh teks memakai huruf monospace bergaya mesin ketik.
- Headline besar memakai huruf display monospace.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Satu kolom panjang rata kiri; nav vertikal di kiri.
- Indeks Studies/Clients berupa daftar baris bernomor.
- Form inquiry berupa label dan kolom isian satu kolom.
- Readout kecil tetap di kanan bawah layar.
- Tombol oranye bundar tetap di kanan bawah setelah scroll.

## 6. Komponen

- Logo bundar "BF".
- Indeks Studies/Clients bernomor (25 entri).
- Daftar Programs: "Brand ID" / "Ecommerce" / "Campaigns" / "Photography" / "Factory".
- Form inquiry: label "Area of Interest:" / "Details:" / "Name" / "Company Name" / "Email Address" / "Notes (Optional)" dan tombol "Submit Form".
- Tombol bundar oranye "Submit Inquiry".
- Readout kanan bawah: persentase scroll dan koordinat pointer.

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- H1: "BEAUTY ENGINEERED™"
- "We are an award-winning, multidisciplinary design and technology studio focused on beauty."
- Nav: "Top" / "Studies" / "Clients" / "Programs" / "About" / "Contact"
- Indeks Studies/Clients: "051_LE LABO" / "073_MUD" / "077_HUCKBERRY" / "078_MALIN+GOETZ" / "095_EAST FORK" / "104_BEVEL" / "121_LOOK OPTIC" / "123_INTO THE GLADE" / "125_WANDER BEAUTY" / "127_DIPTYQUE" / "129_ILIA" / "132_PETER THOMAS ROTH" / "133_KJAER WEIS" / "135_ILIA" / "139_BEVEL" / "144_WANDER BEAUTY" / "146_RISHI TEA" / "149_U BEAUTY" / "150_ILIA" / "151_MALIN+GOETZ" / "152_HYDRINITY" / "154_WONDER BEAUTY" / "158_SISLEY PARIS" / "159_WANDER BEAUTY" / "160_PERRICONE MD"
- "Programs" — "Brand ID" / "Ecommerce" / "Campaigns" / "Photography" / "Factory"
- "About" — "Index Weekly 25 is a multidisciplinary design and technology studio established in 2011 by Daniel Will-Harris, whose unique approach to branding and design is focused on beauty, luxury and wellness."
- "Contact" — "hello@indexweekly25.example" / "Index Weekly 25 1016 W Ojai Ave. Ojai, California 93023"
- "PROJECT INQUIRY" — "Area of Interest:" — "Branding" / "Ecommerce" / "Photography" — "Details:" — "Name" / "Company Name" / "Email Address" / "Notes (Optional)" — "By entering your email, you agree to receive marketing communications." — "Submit Form"

## 8. Animasi

- Scroll readout: persentase scroll berubah mengikuti scroll ("0/100%" → "52/100%" → "100/100%") dan koordinat pointer berubah ("0(X),0(Y)" → "960(X),499(Y)").
- Hover baris study: baris mendapat highlight abu dan preview muncul di kiri.
- Scroll: tombol oranye "Submit Inquiry" muncul setelah scroll; tidak terlihat di screenshot hero.
- Reload: hero sama; readout kembali ke 0.
- Hanya satu durasi yang terukur dari terminal (§8A baris 3); semua durasi lain "tidak tercatat".

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Status | Durasi / Easing | Keterangan |
| 1 | Scroll — readout kanan bawah (persentase scroll + koordinat pointer) | Terverifikasi | tidak tercatat | Live: "0/100%" → "52/100%" → "100/100%"; pointer "0(X),0(Y)" → "960(X),499(Y)"; perubahan terikat posisi scroll (JS), bukan waktu |
| 2 | Hover — baris study (highlight + preview kiri) | BELUM TERAMATI | tidak tercatat | Baris mendapat highlight abu + preview muncul di kiri; hover state tanpa gerakan tertangkap |
| 3 | Scroll — tombol oranye "Submit Inquiry" muncul setelah scroll | Terverifikasi | 0.25s ease-in-out | Tombol tidak terlihat di hero, muncul setelah scroll (inView scale 0→1, terminal) |
| 4 | Reload — hero dan readout | BELUM TERAMATI | tidak tercatat | Hero sama; readout reset ke "0/100%" dan "0(X),0(Y)"; ini reset state awal, bukan gerakan terverifikasi |

Terverifikasi: 2 animasi. Belum teramati: 2 animasi.

## 9. Halaman kedua

- Case study Le Labo — internal: https://indexweekly25.example
- Teks verbatim yang terlihat:
  - "051/ LE LABO"
  - "Year" — "2015-Present"
  - "Team" — "Strategy, Design, Photography, Music"
  - "Program" — "Factory"
  - "Service" — "Creative Direction" / "Art Direction" / "Ecommerce Design" / "Web Development" / "Photography" / "Email Design" / "Print Design" / "Music Production"
  - "In 2015, we established a lasting and rewarding partnership with Le Labo to help translate the brand into a digital experience through the redesign of their ecommerce website"
- Nav kanan halaman kedua: "Top" / "Brief" / "Discovery" / "Ecommerce" / "Campaigns" / "Misc." / "Results" / "Studies".
- Foto besar: tangan bersarung memegang botol parfum.
- Halaman kedua ini dibangun di build sebagai view kedua (klik "051_LE LABO" di indeks; klik "Top" / logo kembali ke homepage).

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Readout scroll dibangun dengan JS nyata di build: mulai "0/100%" + "0(X),0(Y)", persentase mengikuti posisi scroll, koordinat mengikuti posisi pointer.
- Hover baris study dibangun sebagai :hover state di build (highlight abu + preview muncul di kiri); §8A baris 2 tetap BELUM TERAMATI — nilai `.study-thumb` .35s dari terminal HANYA untuk preview, bukan untuk highlight baris, jadi tidak mengisi §8A baris 2.
- `slotScroll` 10s dari terminal adalah teks slot yang berjalan di daftar clients/studies saat hover baris — BUKAN readout scroll §8A baris 1; jangan dicampur.
- Readout scroll TIDAK punya durasi CSS (JS-driven) — §8A baris 1 tetap "tidak tercatat".
- Tombol "Submit Inquiry" di build muncul setelah scroll dengan animasi inView 0.25s ease-in-out (scale 0→1) sesuai nilai terminal terukur.
- Foto-foto produk dan foto Le Labo memakai placeholder berlabel "[Foto] ..." — bukan foto asli.
- Form inquiry TIDAK diisi di observasi; di build dibangun statis (label dan kolom isian saja, tanpa pengiriman).
- Tidak ada kontradiksi internal yang ditemukan antara laporan observasi dan cross-check curl (homepage HTTP 200, 179.897 byte; "Index Weekly 25" 4× di HTML mentah).

## 12. Yang TIDAK direplika / tidak teramati

- Angka "Results" di halaman Le Labo: berada di bawah fold di screenshot, tidak dikutip — tidak dibangun.
- Kalimat terakhir paragraf Le Labo di tepi layar ("...through the redesign of their ecommerce website" — kata-kata setelahnya di tepi layar tidak dikutip) — tidak dilengkapi.
- Tidak ada cookie modal, pop-up, atau chat widget yang terlihat di screenshot; tidak ada yang dibangun.
- Tidak ada video yang terlihat memutar; tidak ada yang dibangun.
## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 28 Nov 2026 ~05:00 Makkah (cara Moy: curl homepage + unduh CSS + bedah python3). Homepage HTTP 200 (redirect ke www), 179.897 byte. CSS: 1/1 file — `_next/static/css/75463bc42228c21f.css` (63.513 byte, Next.js).

- Variabel durasi (di `:root`): `--duration-fast: .12s`, `--duration-base: .2s`, `--duration-slow: .4s`, `--duration-slower: .5s`; default transition `.15s`; easing `--ease-out: cubic-bezier(0,0,.2,1)`, `--ease-in-out: cubic-bezier(.4,0,.2,1)`. Semua durasi di bawah memakai variabel ini (nilai resolved dicantumkan).
- Keyframes (45 buah, antara lain): `inView` (scale 0→1), `outOfView` (scale 1→0), `slotScroll` (translate 0→-50%), `headerIn` (opacity 0 sampai 80% lalu 1), `sidebarIn` (opacity 0 + height 0 → height 2000px), `navDotsIntro` (opacity 0 + bg `#fd630c` → opacity 1), `study-thumb-in` (opacity 0 + translateY 8px → 1/0), `study-thumb-out` (kebalikan), `acPointerPulse` (opacity .2→1→.2), `initialUnzip` / `mainUnzip`, `openDetail` / `closeDetail`, `openCookies`, `headerBannerIn`.
- Durasi/easing terukur (selector + properti):
  - `.slotMachine:is(.active,.is-hot) .slotScroll` dan `.clients-list:not(.is-following) .slotMachine:hover .slotScroll` — `animation: slotScroll 10s linear .5s infinite` (teks slot berjalan di daftar clients/studies, aktif + saat hover).
  - `.submitInquiryButton` — `width: 139px; height: 139px; border-radius: 50%; position: fixed; bottom: 125px; right: 25px; transition: transform var(--duration-slow) ease-in-out` (= **.4s**); `.submitInquiryButton.inView` — `animation: inView .25s ease-in-out`; `.submitInquiryButton.outOfView` — `animation: outOfView .25s ease-in-out`; `.submitInquiryButton.grow` — `transform: scale(30)`; `.submitInquiryButton.is-desktop:before` — `transition: transform .2s`.
  - `.study-thumb.is-in` — `animation: study-thumb-in .35s ease-out both`; `.study-thumb.is-out` — `animation: study-thumb-out .35s ease-in both`.
  - `.headerText` — `animation: headerIn .7s ease-in-out`; `.sidebar` — `animation: sidebarIn 1s ease-in-out`; `.navDots.intro` — `animation: navDotsIntro .6s ease-in-out forwards`.
  - `.detail` — `animation: initialUnzip .85s ease-in-out`; `.projectInquiryDetail` — `initialUnzipProject .3s ease-in-out`; `.detailBody.opening` / `.projectInquiryBody.opening` — `openDetail .15s ease-in-out`; `.closing` — `closeDetail .15s ease-in-out`; `.projectInquiryContent.open` — `projectInquiryContainerIn .3s ease-in-out`; `.closed` — `projectInquiryContainerOut .3s ease-in-out forwards`.
  - `.cookies` — `animation: openCookies .8s ease-in-out`; `.email` / `.emailMobile` — `headerBannerIn .3s ease-in-out`.
  - `.homeActiveImg` — `animation: homeLastImg var(--duration-slower) ease-in-out` (= **.5s**); `.homeLastImg` — `animation: homeActiveImg var(--duration-slower) ease-in-out` (= **.5s**); `.slide` — `transition: all var(--duration-slower) ease-in-out` (= **.5s**).
  - `.acPointer` — `transition: all .3s ease-in-out`; `.acPointer.animate` — `animation: acPointerPulse 3s ease-in-out infinite`.
  - `input` / `textarea` — `transition: background-color .25s ease-in-out`; `.inputWrapper input, .inputWrapper textarea` — `border-color .25s ease-in-out, background-color .25s ease-in-out`; `button.primary` — `transition: all .3s ease-in-out`.
  - Hover baris study: `.clients-list .cover-row.is-hot { background-color: #d4d4d440 }`; `.clients-list.is-following .cover-row:hover:not(.is-hot) { background-color: #0000 }` — tidak ada durasi transition yang melekat pada aturan hover baris ini di CSS.
- Font: `NT Bau Mono` (@font-face `NTBauMono-Regular.woff2/woff/eot`, weight 400); `--font-mono: "NT Bau Mono", ui-monospace, monospace`; `--font-sans` sistem.
- Warna token: `--color-red: #fd630c` (oranye tombol Submit Inquiry + checkbox checked + navDotsIntro awal), `--color-mainGray: #e6e7e2`, input `#bfbfbf40` (focus `#bfbfbf66`), error `#fd630c26`, hover row `#d4d4d440`, `#000`, `#fff`, `#8c8c8c`.
- Breakpoint: `@media (min-width: 640px / 768px / 1024px / 1148px / 1280px / 1536px)`, `@media (max-width: 767px)`, `@media (hover: hover)`, `@media (prefers-reduced-motion: reduce)`.
- Border-radius: mayoritas `0`; tombol Submit Inquiry `50%`; `.25rem` (1×).
- Ukuran teks (variabel): `--text-3xs: 10px`, `--text-2xs: 11px`, `--text-xs: 12px`, `--text-sm: 13px`, `--text-md: 17px`, `--text-lg: 32px`, `--text-xl: 40px`, `--text-2xl: 60px`, `--text-3xl: 70px`, `--text-4xl: 90px`; body `font-size: var(--text-xs)` (12px), `line-height: 21px`.
- Class H1/container/grid: H1 `<h1 class="rz-headline type-display">` — "Beauty Engineered™" (dua span `.rz-headline-line`). `.type-display { font-size: var(--text-2xl) }` (= 60px); aturan `.rz-headline` terpisah menyebut `font-size: 50px` — dua nilai ini sama-sama ada di CSS, laporkan apa adanya. `.container { width: 100% }`, `--container-padding: 10px` (12px ≥768px), `.px-container`; grid: `.grid`, `grid-cols-1/2/6`.
- Inline style relevan: hanya 5 atribut `style=` (posisi absolut gambar Next Image) — tidak ada transition/animation. Readout scroll: HTML SSR memuat nilai awal literal `0/100%` + `0(X)` / `0(Y)` di pojok kanan bawah — nilai awal statis, tanpa durasi CSS; perubahannya terikat posisi scroll via JS (string `scroll` tidak muncul di HTML homepage; logika ada di chunk JS eksternal yang tidak dibedah di sini).
- CATATAN PEMETAAN §8A (2/4): (1) scroll readout — LIVE: "0/100%" → "52/100%" → "100/100%" + koordinat pointer "0(X),0(Y)" → "960(X),499(Y)" → Terverifikasi, tidak tercatat (tetap): tidak ada durasi/animasi CSS yang memetakan ke readout ini — nilainya di HTML hanya state awal 0, perubahannya terikat posisi scroll (JS), bukan waktu. Tidak ada kandidat durasi CSS. (2) hover baris study — highlight abu + preview muncul di kiri → TERPETAKAN (sebagian): `.study-thumb.is-in` `study-thumb-in .35s ease-out both` / `.is-out` `.35s ease-in both` — selector + properti + konteks (thumbnail preview study) cocok jelas untuk bagian preview. Untuk highlight barisnya sendiri: kandidat, belum dipetakan — warna hover terukur (`.cover-row.is-hot` `#d4d4d440`) tapi tanpa durasi transition. Tambahan kandidat: `.slotMachine:hover .slotScroll` `10s linear .5s infinite` di `.clients-list` — gerakan teks slot saat hover baris, kemungkinan terkait, belum yakin. (3) scroll — tombol oranye "Submit Inquiry" muncul setelah scroll → TERPETAKAN: `.submitInquiryButton.inView` `animation: inView .25s ease-in-out` (keyframes `inView`: scale 0→1) + `.outOfView` `.25s` — selector + properti + konteks (tombol yang sama, muncul/hilang ikut scroll) cocok jelas. Pendukung: `transition: transform var(--duration-slow)` (= .4s) pada tombol yang sama. (4) reload — hero sama, readout reset 0 → tidak ada kandidat (reset adalah state awal HTML, bukan animasi).
