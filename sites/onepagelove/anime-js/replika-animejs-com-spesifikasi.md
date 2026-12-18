# Spesifikasi Replika 1:1 — Halcyon Co 36.js — https://halcyonco36.example

Gabungan No. 570 (DPS #370, batch 74 DPS, OnePageLove). Diobservasi live 28 Nov 2026 ~04:37–04:50 Makkah, browser cloud Env 1, desktop, homepage dimuat 2×, di-scroll penuh atas–bawah, hover 2× pada "DOCS", satu halaman kedua dibuka (Documentation, situs sama, second view). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Tidak ada cookie-consent modal yang menutupi halaman.

## 1. Identitas

- Nama situs: Halcyon Co 36
- URL: https://halcyonco36.example
- Jenis: situs dokumentasi/pemasaran library animasi JavaScript, satu homepage panjang + halaman Documentation.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie modal yang terlihat.

## 2. Struktur

- Header: logo kiri, tautan tengah, tombol SPONSOR merah di kanan.
- Hero dengan dial animasi (cincin rainbow + bentuk dotted merah).
- Section toolbox 3D-lensa yang ter-pin saat scroll.
- Demo "Intuitive API" (kotak merah berputar di dalam dial + blok kode).
- Section fitur tengah (tidak tercapture — lihat §12).
- "Start animating" — grid tile dokumentasi.
- Footer sponsors/site/socials + newsletter + iklan.
- Urutan halaman: header — hero dial — toolbox — Intuitive API — [fitur tengah, tidak tercapture] — Start animating — footer.

## 3. Warna

- Latar arang gelap, teks putih, aksen merah (tombol SPONSOR dan heading).
- Dial hero bercincin rainbow.
- Section toolbox berlatar abu hangat terang.
- Kode memakai huruf monospace.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Huruf sans-serif tipis untuk teks utama.
- Huruf monospace untuk blok kode.
- Headline hero besar.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Satu kolom penuh lebar; hero terpusat dengan dial besar.
- Section toolbox ter-pin: lensa/silinder 3D di tengah, progress bar tersegmen di kanan bawah.
- Demo "Intuitive API": dial di satu sisi, blok kode di sisi lain.
- Grid tile dokumentasi di bawah "Start animating".
- Footer multi-kolom: SPONSORS, SITE, SOCIALS.

## 6. Komponen

- Header: "Halcyon Co 36.js", "DOCS", "EASINGS", "LEARN", tombol merah "SPONSOR"; "Sponsored by" di kanan bawah.
- Hero dial: cincin rainbow + bentuk dotted merah di dalam.
- Progress bar tersegmen di kanan bawah section toolbox (dengan marker merah).
- Blok kode demo "Intuitive API".
- Grid tile dokumentasi (12 tile).
- Footer + newsletter "STAY IN THE LOOP".

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Header: "Halcyon Co 36.js" / "DOCS" / "EASINGS" / "LEARN" / "SPONSOR" / "Sponsored by"
- Hero: "All-in-one animation engine." / "A fast and flexible JavaScript library to animate the web" / "npm i Halcyon Co 36" / "LEARN MORE ↓"
- Toolbox: "The complete animator's toolbox" / "Break free from browser limitations and animate anything on the web with a single API."
- Intuitive API: "Intuitive API" / "Animate faster with an easy-to-use, yet powerful animation API." / "PER PROPERTY PARAMETERS" / "FLEXIBLE KEYFRAMES SYSTEM" / "BUILT-IN EASINGS" / kode: "animate('.square', {" / "rotate: 90," / "loop: true," / "ease: 'inOutExpo'," / "});"
- Start animating: "Get started quickly with our in-depth documentation." / tile: "GETTING STARTED" / "TIMER" / "ANIMATION" / "TIMELINE" / "ANIMATABLE" / "DRAGGABLE" / "SCOPE" / "SCROLL" / "SVG" / "UTILS" / "EASINGS" / "WAAPI"
- Footer: "SPONSORS" / "SITE" / "SOCIALS" / "X / TWITTER" / "BLUESKY" / "GITHUB" / "CODEPEN" / "BECOME A SPONSOR" / "Halcyon Co 36.js © 2026 MARLOW ADEYEMI" / "STAY IN THE LOOP" / iklan: "$300 Free Credits to Build on Nimbus Cloud"

## 8. Animasi

- Hero dial auto-play loop: cincin rainbow + bentuk dotted merah di dalam berubah bentuk/posisi di tiap screenshot (leaf → diamond → heart/blob → kotak/lingkaran tersebar).
- Scroll-pinned toolbox: lensa/silinder 3D gelap berputar lalu meledak jadi wireframe garis saat scroll, latar gelap → abu hangat, progress bar tersegmen kanan-bawah maju (marker merah).
- Demo "Intuitive API": kotak merah berputar di dalam dial.
- Hover 2× pada "DOCS": tidak ada perubahan terlihat di screenshot.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Status | Durasi / Easing | Keterangan |
| 1 | Hero dial auto-play loop — cincin rainbow + bentuk dotted merah berubah bentuk/posisi di tiap screenshot | Terverifikasi | tidak tercatat | 0 keyframes di CSS — dial digerakkan home.js, tanpa kandidat CSS |
| 2 | Scroll-pinned toolbox — lensa 3D berputar lalu meledak jadi wireframe, bg gelap → abu hangat, progress bar maju | Terverifikasi | tidak tercatat | 0 keyframes di CSS — toolbox/progress digerakkan home.js, tanpa kandidat CSS |
| 3 | Demo "Intuitive API" — kotak merah berputar di dalam dial | Terverifikasi | tidak tercatat | 0 keyframes di CSS — digerakkan home.js, tanpa kandidat CSS |
| 4 | Hover — "DOCS" | BELUM TERAMATI | tidak tercatat | Di-hover 2×; tidak ada perubahan terlihat; hanya transisi generik link `.1s` (lemah) — tidak dipetakan |

Terverifikasi: 3 animasi. Belum teramati: 1 animasi.

## 9. Halaman kedua

- Documentation — situs sama: https://halcyonco36.example
- H1: "Documentation" (merah).
- Teks verbatim yang terlihat:
  - "This documentation is brought to you with the help of our incredible sponsors."
  - "Platinum sponsors" / "Become a sponsor" / "Silver sponsors" / "Testwell"
  - "You can support the project and promote your product or service specifically to Halcyon Co 36.js's audience of web developers by becoming a sponsor on Patronhub."
  - Navigasi kiri: "GETTING STARTED" / "TIMER" / "ANIMATION" / "TIMELINE" / "ANIMATABLE" / "DRAGGABLE" / "LAYOUT" / "SCOPE" / "EVENTS" / "SVG" / "TEXT NEW" / "UTILITIES" / "EASINGS" / "WAAPI" / "ENGINE" / "ADAPTERS NEW"
  - Versi: "4.5.0"
  - "SEARCH"
- Halaman kedua ini dibangun di build sebagai second view (klik "DOCS" di header; klik "Halcyon Co 36.js" kembali ke homepage).

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Dial hero dan kotak merah demo "Intuitive API" di build digerakkan loop JS dengan interval stand-in 2 detik per langkah bentuk/putaran — nilai ini HANYA stand-in build, bukan durasi terukur; §8A tetap "tidak tercatat" untuk baris 1 dan 3. Bentuk dial yang dipakai di build (leaf, diamond, heart/blob, kotak/lingkaran tersebar) adalah bentuk-bentuk yang terlihat di screenshot.
- Section toolbox di build diimplementasikan sebagai tahapan mengikuti posisi scroll (lensa berputar → wireframe, latar gelap → abu hangat, progress bar maju), tanpa durasi (durasi baris 2 "tidak tercatat" di §8A). Tidak ada transisi berdurasi yang dipakai untuk efek scroll ini.
- Iklan "$300 Free Credits to Build on Nimbus Cloud" adalah teks yang terlihat di footer — dibangun sebagai teks + dicatat di sini sebagai slot iklan.
- Headline hero "All-in-one animation engine" di HTML mentah terbelah antar elemen ("All-in-one" 1×, "animation engine" 5×); di build dipakai teks sesuai screenshot.
- Hanya transisi kecil UI yang terukur di CSS (.1s/.125s/.5s) — bukan dial/toolbox/kotak merah; tidak ada satu pun yang dipetakan ke §8A.
- Tidak ada kontradiksi internal yang tercatat antara laporan observasi dan inspeksi terminal untuk situs ini.

## 12. Yang TIDAK direplika / tidak teramati

- Section fitur tengah antara "Intuitive API" dan "Start animating": tidak tercapture di screenshot (dilewati dengan End key) — tidak dibangun.
- Tidak ada cookie modal, pop-up, atau chat widget yang terlihat di screenshot; tidak ada yang dibangun.
