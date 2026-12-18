# Prompt Replika 1:1 — Tomasz Novak Co — https://tomasznovakco.example

Buat replika 1:1 situs di atas sebagai SATU file index.html mandiri (CSS dan JS inline, tanpa aset eksternal, tanpa gambar, tanpa preview). Ikuti spesifikasi di bawah ini persis.

ATURAN DASAR (tidak boleh dilanggar):
1. Teks disalin VERBATIM persis seperti di spesifikasi, termasuk typo, ejaan aneh, dan kata yang tersambung tanpa spasi. Jangan lengkapi teks yang terpotong.
2. Warna dideskripsikan dengan kata-kata saja. JANGAN karang kode hex warna dan JANGAN karang nama font. Di build, font-family hanya keluarga generik (sans-serif, serif, monospace). Di build, JANGAN pakai kode hex, rgba, hsl, atau nama font apa pun.
3. Durasi animasi: pakai "tidak tercatat" kecuali spesifikasi mencatat durasi terukur. JANGAN karang angka durasi. Hanya animasi berstatus Terverifikasi yang diimplementasikan sebagai gerakan di build; di situs ini §8A 0/3 — semua tampil statis, kecuali panel Information yang dibangun sebagai overlay view yang muncul/hilang instan (tanpa transisi berdurasi).
4. Banner cookie/persetujuan dan dialog pop-up TIDAK PERNAH direplika di build. Teksnya hanya ada di bagian 12 spesifikasi.
5. TANPA elemen audio di build. Video diganti placeholder berlabel tanpa pemutaran.
6. Tulis huruf kapital secara literal apa adanya; jangan pakai properti CSS yang mengubah kapitalisasi teks.
7. Teks yang hanya ada di bagian 12 TIDAK masuk ke build.
8. Tabel per-animasi di bagian 8A harus direplika apa adanya.
9. Halaman kedua (Information) adalah overlay view di atas homepage, BUKAN halaman terpisah — bangun sebagai panel overlay yang dibuka/ditutup lewat "Information".

---

# Spesifikasi Replika 1:1 — Tomasz Novak Co — https://tomasznovakco.example

Gabungan No. 543 (DPS batch 69, OnePageLove). Diobservasi 28 Nov 2026 ~03:45–03:55 Makkah, browser cloud Env 1, desktop 1919×998, homepage dimuat 2× (kedua load tampak identik), di-scroll penuh, hover 2×, satu halaman kedua dibuka (Information). Tidak ada panel cookie, tidak ada login, tidak ada harga.

## 1. Identitas

- Nama situs: Tomasz Novak Co
- URL: https://tomasznovakco.example
- Jenis situs: situs portofolio desainer (satu halaman + panel Information sebagai overlay).
- Bahasa: Inggris.
- Judul tab: tidak tercatat di laporan.

## 2. Struktur

- Homepage: https://tomasznovakco.example
- Halaman kedua yang dibuka: Information — https://tomasznovakco.example — BUKAN halaman terpisah: klik "Information" membuka panel teks di atas homepage; homepage di belakangnya menjadi blur dan memudar (lihat §9).
- Urutan konten homepage:
  1. Header (latar putih polos)
  2. Intro (teks rata tengah)
  3. Hero image (foto full-width)
  4. Section "SELECTED WORK" — 5 proyek berurutan, masing-masing gambar full-width + caption di bawahnya
- TIDAK ADA footer; halaman berakhir di bawah proyek terakhir.

## 3. Warna

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Header: latar putih polos; nama "Tomasz Novak Co" hitam tebal; "Information" abu-abu di kanan.
- Intro: teks sans-serif abu-abu medium, rata tengah.
- Judul section "SELECTED WORK": huruf kapital kecil abu-abu.
- Foto hero dan foto proyek: berwarna (foto asli; deskripsi isi di §7).
- Panel Information: teks di atas homepage yang menjadi blur dan memudar ke keadaan pucat.
- Tidak ada kode hex yang dicatat di bagian deskriptif ini.

## 4. Tipografi

(described, no font names published)

- Header: nama situs sans-serif hitam tebal; "Information" abu-abu.
- Intro: sans-serif abu-abu medium, ukuran sedang.
- Judul section: huruf kapital kecil abu-abu.
- Caption proyek: nama proyek + kalimat deskripsi.
- Tidak ada nama font atau berat font yang terpublikasi.

## 5. Layout

- Header: "Tomasz Novak Co" di kiri, "Information" di kanan.
- Intro: teks rata tengah, dua paragraf pendek.
- Hero image: foto full-width di bawah intro.
- Section "SELECTED WORK": satu proyek besar demi satu proyek besar; masing-masing gambar full-width dengan caption di bawahnya.
- Proyek 1 dan 2 diawali nomor kecil di atasnya ("1", "2"); proyek 3–5 menampilkan tahun dan tag di caption.
- Panel Information: panel teks di atas homepage (overlay); saat panel terbuka, scrolling tidak menggerakkan isi panel; header tetap sama dengan "Information" di kanan atas.
- Tidak ada footer.
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan (tidak diukur).

## 6. Komponen

- Header: nama "Tomasz Novak Co" (kiri) + link "Information" (kanan).
- Intro: dua paragraf + tautan "get in touch" bergaris bawah.
- Hero image: foto full-width (lihat §7).
- 5 kartu proyek: gambar full-width + caption (nomor, nama, deskripsi, dan — untuk proyek 3–5 — tahun + tag).
- Label kecil "Case study" di sudut kiri bawah gambar proyek 3.
- Panel Information (overlay): teks bio + daftar "Worked at" / "Worked with" / "Contact" dengan tautan bergaris bawah.
- Tidak ada footer, tidak ada form, tidak ada tombol lain yang tercatat.

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot laporan. Teks yang tidak terlihat tidak dilengkapi.

### 7.1 Header

- Kiri, sans-serif hitam tebal: "Tomasz Novak Co"
- Kanan, teks abu-abu: "Information"

### 7.2 Intro

- "I'm a designer in Los Angeles, building products, spaces and objects across commerce, technology and music. I've worked with clients including NASA JPL, Amazon and YouTube."
- "For new projects, get in touch." — kata-kata "get in touch" bergaris bawah.

### 7.3 Hero image

- Foto full-width, termuat normal: kaki seseorang bercelana panjang beige dan sepatu slip-on kotak-kotak hitam-putih, kaki bersandar pada sebuah televisi kecil dan dua speaker kayu muda; layar televisi menampilkan seorang pria ber-beanie merah.
- Di build diganti placeholder berlabel (bukan foto asli).

### 7.4 Section — SELECTED WORK

- Judul: "SELECTED WORK" (huruf kapital kecil abu-abu).
- Proyek-proyek, dalam urutan tampil; gambar semuanya termuat di observasi dan diganti placeholder berlabel di build:

**1 — Dub**
- Nomor kecil di atas proyek: "1"
- "Dub"
- "Make music with classic films."
- Baris tahun/tag proyek ini berada di bawah tampilan yang tertangkap — tidak tercatat (lihat §12).
- Gambar: laptop terbuka di atas meja kayu menampilkan film still hitam-putih; cakram kuning dijepit di tepi atas laptop.

**2 — Still Night**
- Nomor kecil di atas proyek: "2"
- "Still Night"
- "A love letter to the night."
- Baris tahun/tag proyek ini berada di bawah tampilan yang tertangkap — tidak tercatat (lihat §12).
- Gambar: pemandangan malam gelap dengan bulan sabit bercahaya di atas skyline kota dan sosok kecil mirip kelinci hitam.

**3 — The Disco Network**
- Nomor kecil di atas proyek: "3"
- "The Disco Network"
- "2025"
- "[Commerce]"
- "[Product]"
- "Where every brand finds new shoppers."
- Label kecil "Case study" di sudut kiri bawah gambar.
- Gambar: tangan memegang ponsel yang menampilkan halaman toko ("Caraway" order, "$453.50", "Special offers just for you") di samping dua paper cup dan kue kecil.

**4 — The Disco Experience**
- Nomor kecil di atas proyek: "4"
- "The Disco Experience"
- "2024"
- "[Commerce]"
- "[Product]"
- "An event for people who run stores."
- Gambar: ruangan hangat cokelat-oranye dengan orang-orang, tempat duduk melengkung pink, dan layar pink bercahaya.

**5 — The Disco Collective**
- Nomor kecil di atas proyek: "5"
- "The Disco Collective"
- "2024"
- "[Commerce]"
- "[Product]"
- "A community for people who run stores."
- Gambar: interior toko dengan dinding kayu, rak, seseorang di meja, dan objek bergaris pink-putih.
- Tidak ada footer di bawah proyek terakhir; halaman berakhir di sini.

### 7.5 Panel Information (teks panel, lihat §9)

- "I studied spatial design at ArtCenter, then designed furniture and lighting, graphics for lunar missions, experiential spaces for brands and, most recently, software."
- "Along the way, I've come to believe three things: good work makes you feel something, the right idea comes after many wrong ones, and you can only reference what you know."
- "The rest is building with love and care."
- "Worked at" — "Disco", "Upperstudy", "MKG", "Production Club", "NASA JPL", "Philippe Malouin", "Visibility" (tautan bergaris bawah)
- "Worked with" — "Meta", "Grubhub", "WeTransfer", "Amazon", "YouTube", "And more"
- "Contact" — "Email", "LinkedIn" (tautan bergaris bawah)

## 8. Animasi

- (a) Klik "Information": panel muncul dan homepage di belakangnya menjadi blur dan memudar ke keadaan pucat yang washed-out.
- (b) Hover tautan "Information" dan gambar proyek (masing-masing diulang 2×): tidak ada perubahan warna, ukuran, atau preview yang terlihat di screenshot.
- (c) Scroll: tidak ada fade atau slide yang terlihat saat konten memasuki tampilan; gambar langsung ada.
- Tidak ada durasi animasi yang terukur — semua durasi "tidak tercatat".

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Status | Durasi / Easing | Keterangan |
| --- | --- | --- | --- | --- |
| 1 | Panel Information muncul dan homepage di belakangnya blur dan memudar ke keadaan pucat (overlay view) | BELUM TERAMATI | tidak tercatat | Klik "Information" — panel + homepage di belakangnya; gerakan pembukaan tanpa slide/fade yang tertangkap gerakannya |
| 2 | Hover tautan "Information" dan gambar proyek — tidak ada perubahan warna, ukuran, atau preview yang terlihat | BELUM TERAMATI | tidak tercatat | Hover 2× — tautan "Information" dan gambar proyek |
| 3 | Intro dan gambar proyek masuk tampilan saat scroll tanpa fade/slide terlihat; gambar langsung ada | BELUM TERAMATI | tidak tercatat | Scroll — intro dan gambar proyek |

Terdokumentasi: 0 animasi. Belum teramati: 3 animasi.

## 9. Halaman kedua — Information (https://tomasznovakco.example)

Halaman ini BUKAN halaman terpisah: klik "Information" tidak memuat layout halaman baru — panel teks terbuka di atas homepage, dan homepage di belakangnya menjadi blur dan memudar. Di build, panel ini dibangun sebagai overlay view yang dibuka/ditutup lewat "Information" (lihat §11).

- Teks panel lengkap ada di §7.5.
- Scrolling saat panel terbuka tidak menggerakkan isi panel.
- Header tetap sama, dengan "Information" di kanan atas.
- URL panel: https://tomasznovakco.example (didokumentasikan; build tidak menavigasi ke URL itu).

## 10. Responsif

- Hanya satu ukuran desktop yang diobservasi (viewport/screenshot 1919×998); tablet dan mobile: not verified.

## 11. Catatan + kontradiksi + stand-in

- Foto hero dan kelima foto proyek termuat normal di observasi; di build semuanya diganti placeholder berlabel dengan deskripsi isi foto (bukan foto asli).
- Panel Information dibangun di build sebagai overlay view (klik "Information" membuka panel; klik lagi / tombol tutup menutupnya). Panel tampil instan (muncul/hilang tanpa transisi berdurasi) karena §8A baris 1 berstatus BELUM TERAMATI dan durasi "tidak tercatat" — tidak ada durasi yang dikarang untuk pembukaan/penutupan panel.
- Nilai terminal-only (TIDAK dipetakan ke §8A; §8A tetap "tidak tercatat" — pembukaan dialog tanpa slide/fade yang tertangkap gerakannya):
  - Buka panel 700 ms (halaman mengecil ke 90% + blur 14 px, wash naik ke 93%, `--ease-layer: cubic-bezier(0.65, 0, 0.15, 1)`); teks fade-in + blur hilang 900 ms; settled ~1020 ms.
  - Tutup panel: teks fade-out 150 ms, halaman + wash kembali 600 ms, selesai ~660 ms.
  - Nilai-nilai ini dicatat di sini dan di section INSPEKSI TERMINAL pada prompt; tidak dipakai sebagai durasi di build.
- Kontradiksi (dicatat dua arah, tidak direkonsiliasi):
  - Arah 1 — observasi: "Tomasz Novak Co" yang terlihat adalah teks header, dan tidak ada H1 yang teramati; arah 2 — inspeksi terminal: H1 ADA tapi tersembunyi di HTML: `<h1 class="visually-hidden">Selected work</h1>` (aksesibilitas saja).
  - Arah 1 — "Information" tercatat sebagai halaman kedua dengan URL https://tomasznovakco.example arah 2 — klik "Information" tidak memuat layout halaman terpisah, melainkan membuka panel overlay di atas homepage.
- Tidak ada footer di situs asli; build juga tanpa footer.

## 12. Yang TIDAK direplika / tidak teramati

- Baris tahun/tag proyek "Dub" (proyek 1) — berada di bawah tampilan yang tertangkap, tidak tercatat; tidak dikarang.
- Baris tahun/tag proyek "Still Night" (proyek 2) — berada di bawah tampilan yang tertangkap, tidak tercatat; tidak dikarang.
- Foto hero dan foto proyek: diganti placeholder berlabel di build (bukan foto asli).
- Durasi/easing semua animasi: tidak tercatat (tidak ada durasi yang terukur di observasi ini).
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan.
- Tablet dan mobile: not verified.
- Judul tab: tidak tercatat di laporan.
- Tidak ada panel cookie, tidak ada login, tidak ada harga — tidak ada yang perlu dicatat sebagai tidak direplika di luar itu.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://tomasznovakco.example — dicek terminal 28 Nov 2026, homepage HTTP 200, 18.065 byte.
- CSS: 5 file berhasil diunduh — `normalize.css` 7.772, `webflow.css` 10.762, `j-g-staging.webflow.css` 59.105, `lenis.css` 513, `site.css` 40.134 byte. Total ±118.286 byte. Lenis = smooth-scroll (CSS-nya hanya `overflow: clip` dsb., tanpa durasi).
- Catatan HTML: H1 ADA tapi tersembunyi: `<h1 class="visually-hidden">Selected work</h1>` (`.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(...) }`) — "Tomasz Novak Co" yang terlihat adalah teks header, bukan H1. 5 atribut `style=` inline, 0 blok `<style>`.
- Durasi (properti transition/animation saja, site.css + webflow):
  - Load: `.header { animation: fade-in 800ms var(--ease-out) both, slide-up-load 1400ms var(--ease-out) both }`; `.fade-up-load-delayed` sama + `animation-delay: 200ms`; `.intro-line { animation: intro-blur-in 650ms var(--ease-out) 280ms backwards }`; `.selected-projects-grid { animation: fade-in 650ms var(--ease-out) 360ms backwards }`.
  - Scroll-reveal: `.fade-up-scroll { opacity: 0; transform: translateY(24px); transition: opacity 450ms var(--ease-reveal), transform 450ms var(--ease-reveal) }` (`.is-visible` → opacity 1, translateY 0); reduced-motion: `transition: opacity 200ms ease`.
  - Information layer (storyboard dari komentar `site.css`): `body > main` filter/scale `600ms var(--ease-layer) 60ms` (tutup) / `700ms var(--ease-layer)` (buka); `.info-veil` opacity `600ms … 60ms` / `700ms`; teks info fade-in/blur-out `900ms`; teks tutup `150ms`; close total ~660 ms, open settled ~1020 ms. Buka 0 ms — halaman mengecil ke 90% (`scale: 0.9`) + blur 14 px, wash naik ke 93% (`opacity: 0.93`), teks mengecil 115%→100% — satu gerakan 700 ms (`filter/scale 700ms var(--ease-layer)`; `--ease-layer: cubic-bezier(0.65, 0, 0.15, 1)`); 120 ms — teks fade-in + blur hilang 900 ms; ~1020 ms settled. Tutup: teks fade-out 150 ms, halaman+wash kembali 600 ms, selesai ~660 ms.
  - Kartu proyek: `.project-media { transition: transform 300ms var(--ease-breathe) }` (hover scale 1 → 1.02; `450ms` saat `.is-hot`/focus-visible); tekan: `transform 120ms var(--ease-press)` (scale .995); `.inner-vignette` / `.project-card::before` box-shadow/opacity `300ms` (450 ms saat hot).
  - Header compact (muncul saat scroll-up): masuk `transform 260ms cubic-bezier(0.22,0.61,0.36,1), opacity 220ms ease-out`; sembunyi `transform 325ms …, opacity 275ms ease-out, visibility 0s linear 325ms` (+25% lebih lambat, komentar CSS).
  - Lainnya: `transition: color .2s` (link, 3×), `text-decoration-color 200ms ease-out` / `150ms ease`, `opacity 400ms/300ms/250ms/150ms/100ms ease(-out)` (berbagai elemen), `transition-duration: 1ms` (1×, Webflow).
- Keyframes: `fade-in` (opacity 0→1), `slide-up-load` (translateY 24px→0), `intro-blur-in` (opacity 0 + blur 0.3333em → 1 + blur 0), `spin` (Webflow).
- Easing (variabel di site.css): `--ease-out: cubic-bezier(0.22, 1, 0.36, 1)`; `--ease-reveal: linear(0, 0.0378, 0.1245, …)` (kurva linear() panjang, fallback `--ease-out` bila `linear()` tak didukung); `--ease-breathe: cubic-bezier(0.33, 1, 0.68, 1)`; `--ease-press: cubic-bezier(.4, 0, .2, 1)`; `--ease-layer: cubic-bezier(0.65, 0, 0.15, 1)`; `--ease-out-quad: cubic-bezier(0.25, 0.46, 0.45, 0.94)`. Literal lain: `cubic-bezier(0.22, 0.61, 0.36, 1)` (2×, header compact).
- Font: `Geist, Arial, sans-serif` (22×) + `Geist` saja (16×); `@font-face` Geist woff2 bobot 100–900 + `Geist Wght` variabel (100–900), `font-display: swap`.
- Warna (token, `:root` di webflow CSS): `--_colors---text-secondary: #6e6c69`, `--_colors---text-display: #2a2927`, `--_colors---bg: white`, `--_colors---divider: #e1e0dd`, `--_colors---text-primary: #3e3d3b`, `--_colors---img: #29292933`, `--_colors---img-hover: #29292966`; literal teratas `#fff` 3×, `#333`, `#0082f3`, `#2895f7`, `#C8C8C8`, `#e1e0dd`, `#fcfcfc`, `#ff0` (1×, mark), `#000`.
- Breakpoint: `max-width: 767px` (7×), `max-width: 991px` (5×), `max-width: 479px` (2×), `min-width: 1920px`, `min-width: 1104px` / `max-width: 1103px`, `min-width: 768px`; plus `prefers-reduced-motion: reduce` (6×), `prefers-reduced-transparency: reduce`, `hover: hover and pointer: fine` (4×).
- Radius: `--_radius---s: 4px` (12× pemakaian `border-radius: var(--_radius---s)`), `1px`, `2px`, `calc(var(--_radius---s) + 4px)`.
- Ukuran teks: `--_typography---fs--base: 1rem` (16 px; `.9375rem` pada ≤767 px), `--_typography---fs--xl: 2rem`, `--_typography---fs--s/m/l` (variabel); literal `14px` (3×), `18px`, `38px`, `32px`, `24px`, `12px`, `17px`, `2em`, `1rem`. Intro: `.intro-line, .info-like-home { max-width: 58ch; font-family: Geist; font-size: var(--_typography---fs--base); line-height: 1.6; letter-spacing: 0.013em }`; `.intro-line { position: sticky; top: var(--intro-top, 0px) }`.
- H1 / container / grid: H1 = `.visually-hidden` "Selected work" (aksesibilitas saja). Tidak ada aturan `.w-container` di CSS yang diunduh (layout Webflow memakai grid kustom situs). Grid: `grid-template-columns: 1fr 1fr`, `1fr`, `1fr 360px`, `1fr 1fr 1fr`, `1.5fr 2fr` (beberapa pola section/kartu). `.info-layer { position: fixed; inset: 0; z-index: 9998 }`, `.info-veil { position: fixed; inset: 0; z-index: 9997 }`.
- CATATAN PEMETAAN §8A (dari file terminal — dicatat apa adanya; brief tugas menetapkan §8A situs ini tetap 0/3 BELUM TERAMATI, jadi nilai-nilai di bawah TIDAK dipetakan ke §8A):
  - (a) Klik "Information" → panel muncul + homepage blur/fade: file terminal mencatat pemetaan ini (observasi memverifikasi gerakannya; nilai CSS spesifik untuk interaksi ini, storyboard di komentar `site.css`). Brief tugas menetapkan baris §8A-nya tetap BELUM TERAMATI (pembukaan dialog tanpa slide/fade yang tertangkap gerakannya) dan §8A tetap "tidak tercatat".
  - (b) Hover link "Information" / gambar proyek: tidak terpetakan. CSS punya hover (`.project-media` scale 1→1.02, `300ms var(--ease-breathe)` / 450 ms; link `color .2s`, `text-decoration-color 150–200ms`) — tapi observasi mencatat TIDAK ADA perubahan terlihat pada hover yang diuji 2×.
  - (c) Scroll intro/gambar proyek: tidak terpetakan. CSS punya scroll-reveal (`.fade-up-scroll` opacity+translateY 24 px, `450ms var(--ease-reveal)`) dan animasi load (header `800ms`/`1400ms`, intro `650ms` delay 280 ms, grid `650ms` delay 360 ms) — tapi observasi mencatat TIDAK ADA fade/slide terlihat saat konten masuk viewport, dan kedua load tampak identik.
