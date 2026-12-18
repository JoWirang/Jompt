# Spesifikasi Replika 1:1 — Clearway Collective — https://clearwaycollective.example

Gabungan No. 1022 (DPS batch 165, Awwwards; 200-Tambahan-2 #22). PARTIAL cookie #38. Diobservasi live 29 Nov 2026, browser cloud Environment 1, desktop, load 1 SAJA — situs di-skip di bawah aturan cookie keras: tidak ada hover, tidak ada halaman kedua, tidak ada load 2, tidak ada reload. Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login, tidak ada kontrol cookie yang diklik. Panel cookie muncul belakangan di sesi yang sama, menutupi sebagian hero; teks panel dicatat di §12 saja dan TIDAK dibangun.

## 1. Identitas

- Nama situs: Clearway Collective
- URL: https://clearwaycollective.example
- Jenis: situs perusahaan MVNE (layanan operator virtual).
- Bahasa: Inggris.
- PARTIAL cookie #38: panel cookie kanan-bawah menutupi sebagian hero; header + headline hero + tombol tertangkap sebelum panel muncul.

## 2. Struktur

- Header: logo "Clearway Collective" + mark kotak, tautan "PRODUCTS +", "SOLUTIONS +", "RESOURCES +", "SERVICES", tombol "GET IN TOUCH".
- Hero: eyebrow "[ RECOGNIZED AS THE BEST MVNE GLOBALLY ]", headline "Streamline Operations, Skyrocket Revenue, and Delight Customers", tombol "SERVICES →" dan "PRODUCT →".
- Tidak ada halaman kedua yang dibuka; tidak ada scroll, hover, load 2, atau reload yang dilakukan.
- Urutan halaman: header — hero (panel cookie muncul belakangan, tidak dibangun).

## 3. Warna

- Latar sangat gelap, hampir hitam.
- Headline sangat besar, tebal, huruf biru-putih pucat.
- Tautan header huruf kecil abu-abu pucat, huruf kapital berjarak.
- Logo mark kotak biru pucat.
- Tombol "GET IN TOUCH" dan "PRODUCT" biru pucat dengan teks gelap; tombol "SERVICES" gelap dengan teks pucat.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL di bawah.

## 4. Tipografi

- Headline sangat besar, tebal, huruf tegak biasa.
- Tautan header kecil, huruf kapital berjarak.
- Eyebrow hero kecil dengan tanda kurung siku.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL di bawah.

## 5. Layout

- Header satu baris: logo kiri, tautan tengah, tombol "GET IN TOUCH" kanan.
- Hero: eyebrow di atas, headline besar di tengah, dua tombol di bawah headline.
- Hanya ukuran desktop yang dicek (lihat §10).

## 6. Komponen

- Header: "Clearway Collective" (logo + mark kotak biru pucat), "PRODUCTS +", "SOLUTIONS +", "RESOURCES +", "SERVICES", "GET IN TOUCH".
- Hero eyebrow: "[ RECOGNIZED AS THE BEST MVNE GLOBALLY ]".
- Hero headline: "Streamline Operations, Skyrocket Revenue, and Delight Customers".
- Hero tombol: "SERVICES →", "PRODUCT →".
- Panel cookie: TIDAK dibangun (lihat §12).

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Header: "Clearway Collective" / "PRODUCTS +" / "SOLUTIONS +" / "RESOURCES +" / "SERVICES" / "GET IN TOUCH"
- Hero: "[ RECOGNIZED AS THE BEST MVNE GLOBALLY ]" / "Streamline Operations, Skyrocket Revenue, and Delight Customers" / "SERVICES →" / "PRODUCT →"

## 8. Animasi

- Kemunculan panel cookie: panel tidak ada di screenshot pertama dan ada belakangan di sesi yang sama; kemunculannya tidak tertangkap sebagai gerak antar screenshot (BELUM).

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Load halaman (kemunculan panel cookie) | Panel cookie kanan-bawah | Panel muncul menutupi sebagian hero, termasuk area tombol "PRODUCT" | BELUM | tidak tercatat | Kemunculan saja; tidak ada gerak tertangkap antar screenshot; panel cookie TIDAK dibangun |

Terverifikasi: 0 animasi. BELUM: 1 animasi.

## 9. Halaman kedua

- Tidak ada halaman kedua yang dibuka (situs di-skip di bawah aturan cookie keras).
- Tidak ada halaman kedua yang dibangun; semua tautan header di build bersifat data-dead.

## 10. Responsif

- Hanya ukuran desktop yang dicek (load 1 saja). Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- PARTIAL cookie #38: panel cookie TIDAK ada di screenshot pertama dan muncul belakangan di sesi yang sama, menutupi seperempat kanan-bawah viewport dan area tombol "PRODUCT"; kontrol panel TIDAK diklik dan situs di-skip; build hanya berisi konten yang tertangkap sebelum panel muncul (header + hero) + §11 ini.
- Headline hero terkonfirmasi identik di inspeksi terminal (tag H1 dengan teks yang sama) + §11 ini.
- Tidak ada stand-in berangka di build ini: satu-satunya baris §8A BELUM dan panel cookie tidak dibangun; §8A tetap "tidak tercatat".
- Tidak ada form yang diisi; tidak ada sign-in yang dicoba.

## 12. Yang TIDAK direplika / tidak teramati

- Panel cookie (kanan-bawah, kartu biru-abu pucat besar, menutupi sekitar seperempat kanan-bawah viewport dan sebagian hero) — TIDAK PERNAH dibangun. Teksnya yang terlihat dicatat di sini saja:
- "We use cookies!"
- "This website uses essential Cookies to ensure its proper operation and tracking cookies to understand how you interact with it. The latter will be set only after consent."
- "ACCEPT & ENTER"
- "LEAVE"
- Isi halaman di bawah hero, halaman kedua, dan interaksi hover — tidak teramati (situs di-skip di bawah aturan cookie keras).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 29 Nov 2026 ~18:40 Makkah (cara Moy: curl homepage + unduh CSS + bedah python3). Homepage HTTP 200, 315.280 byte, 0,83 detik, final URL sama. 16 `<script src>`, 19 atribut inline `style` (tidak ada yang berisi transition/animation), 6 blok `<style>` inline (1.607 + 4.179 + 395 karakter, dst). Cek silang curl parent: "Clearway Collective" 39x — situs hidup.

- H1: `<h1 class="section__heading text-balance">Streamline Operations, Skyrocket Revenue, and Delight Customers</h1>` (teks sama dengan observasi browser).
- File CSS (1 file, total 200.948 karakter): `effortel-new.webflow.shared.99f1fa3cb.min.css` 200.960 B (cdn.prod.website-files.com).
- Font: display/body **Satoshi Variable** (`--font-family--display: "Satoshi Variable", sans-serif`; `--font-family--body: "Satoshi Variable", sans-serif`; @font-face Satoshi Variable). Monospace **Et Mono** (`--font-family--monospaced: "Et Mono", Impact, sans-serif`; @font-face Et Mono). Dekoratif **Eeeeeet** (@font-face, 1x). Lainnya: webflow-icons; fallback Arial/sans-serif, Helvetica Neue/Helvetica/Ubuntu/Segoe UI/Verdana.
- Ukuran H1: `--h1--font-size: var(--common-used--size-4)` = **4em**; `--h1--font-size-tablet: 56px`; `--h1--font-size-mobile: 36px`. Ukuran lain terukur: 14px (6x), 18px (4x), 24px (2x), .85em (6x), .8em (5x), .9em (4x), 2em (3x), 1em (2x), .95em (2x), 1.14vw (2x).
- Warna token (hex, teratas): `#5f6f77` 16x (abu-biru), `#fff` 15x, `#3898ec` 7x (biru), `#ffffff1a` 7x, `#22282a` 6x, `#000` 5x, `#3b414480` 3x, `#5f6f774d` 3x, `#d5e1e700` 3x, `#d5e1e7` 2x, `#e4edf1` 2x, `#fee09f` 2x (kuning pucat), `#9bf7ff` 2x (cyan terang), `#66e8fa` 2x, `#0082f3` 2x, `#5d6c7b` 2x, `#b1c5ce80` 2x, `#ddd`/`#ccc`/`#222` 6x tiap, `#fafafa` 3x, `#c8c8c8` 3x. Catatan: `#0000` 48x dan `#fff0` 17x adalah transparan, bukan warna. Tidak ada rgb()/rgba() di luar hex di file ini.
- Durasi / easing / keyframes terukur (terminal-only): transition (nilai persis, webflow.css): `background-color .2s, border-color .2s` (7x); `opacity .2s` (5x); `color .2s` (4x); `opacity .2s, transform .2s` (3x); `color .5s` (3x); `background-color .1s, color .1s` (2x); `transform .2s` (2x); `background-color .2s` (2x); `box-shadow .1s` (2x); `opacity .3s` (2x); `all .3s` (1x); `opacity .15s` (1x); `background-color .15s` (1x); `border-color .15s` (1x); `background-color .2s, box-shadow .15s` (1x); `opacity .35s` (1x); `transform .4s` (1x); `filter .3s, border-color .4s, background-color .3s` (1x); `border .2s` (1x); `height .2s` (1x); `border-radius .4s cubic-bezier(.368,.012,.094,.977)` (1x); `background-color .3s` (1x). Transition dengan cubic-bezier khas (kemungkinan elemen hero/interaktif): `transform .5s cubic-bezier(.439,.012,0,1.001)`; `opacity .5s, height .8s cubic-bezier(.439,.007,.006,1.007)`; `all .6s cubic-bezier(.363,.018,.023,1.006)`; `width .8s cubic-bezier(.48,-.005,0,.989)`; `transform .8s cubic-bezier(.398,.012,.058,.995), opacity .4s`; `transform .6s cubic-bezier(.526,.007,0,.989)` (2x, salah satunya + `opacity .3s`); `width .65s cubic-bezier(.632,-.005,0,1.007)`; `transform 1s cubic-bezier(.433,.006,0,.995)`. @keyframes: hanya `spin` — dipakai `.8s linear infinite spin` (1x, loader/spinner). Easing: `linear` 8x; `cubic-bezier(.526,.007,0,.989)` 2x; masing-masing 1x: `cubic-bezier(.439,.012,0,1.001)`, `cubic-bezier(.439,.007,.006,1.007)`, `cubic-bezier(.363,.018,.023,1.006)`, `cubic-bezier(.48,-.005,0,.989)`, `cubic-bezier(.398,.012,.058,.995)`, `cubic-bezier(.632,-.005,0,1.007)`, `cubic-bezier(.368,.012,.094,.977)`, `cubic-bezier(.433,.006,0,.995)`.
- Layout: display `flex` 307x, `grid` 10x. Container: class `page-wrapper`, `nav__wrapper`, `grid-1-1` (3x), `floating__nav-wrapper`, `m-nav__top-wrapper`; max-width terukur: 940px (1x, container Webflow standar), 728px (1x), 100em (3x), 96vw (1x), 82.3vw (1x), 60% (1x). Breakpoint @media: max-width 479px (4x), 991px (3x), 767px (3x); min-width 768px (1x), 1920px (1x). Border-radius: 1em (28x), 1.5em (23x), .63em (20x), .75em (15x), .5em (8x), .74em (7x), 12px (4x), 50% (3x), 1.25em (3x), 1.3em (3x), 100% (2x), 1.38em (2x), 0 (4x); variabel `--border-radius--1`, `--border-radius--0-75`, `--border-radius--0-5`, `--border-radius--0-25`, `--border-radius--1-5`.
- CATATAN PEMETAAN §8A: §8A parent 0/1, TIDAK ADA baris Terverifikasi (satu-satunya kandidat: kemunculan panel cookie — BELUM, kemunculan saja tanpa gerak tertangkap). **Tidak ada fill.** Semua nilai di atas terminal-only.
