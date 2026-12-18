# Prompt Replika 1:1 — Julian Weber Press — https://julianweberpress.example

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
9. Halaman kedua yang eksternal didokumentasikan saja (URL), TIDAK dibangun — build hanya homepage.

# Spesifikasi Replika 1:1 — Julian Weber Press — https://julianweberpress.example

Gabungan No. 567 (DPS #367, batch 74, OnePageLove). Diobservasi live 28 Nov 2026 ~04:37–04:50 Makkah, browser cloud Env 1, desktop, homepage dimuat 2×, di-scroll penuh atas–bawah, hover 2× pada "Raspberry", satu halaman kedua dibuka (x.com, eksternal, 403 ERROR). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Tidak ada cookie-consent modal yang menutupi halaman.

## 1. Identitas

- Nama situs: Julian Weber Press (Julian Weber Press).
- URL: https://julianweberpress.example
- Jenis: situs portofolio interactive director, satu halaman scroll panjang + halaman kedua eksternal (x.com, 403 ERROR).
- Bahasa: Inggris (dengan sisipan Italia di bio dan footer).
- Tidak ada login gate atau age gate; tidak ada cookie modal yang terlihat.

## 2. Struktur

- Hero: nama raksasa "luigi-de-rosa" huruf outline + disc hitam besar.
- Headline: "INTERACTIVE DIRECTOR BASED IN VICENZA, ITALY." + "WILL FOLLOW A CURATED SELECTION OF WORKS:".
- Tiga tautan work: "→ Raspberry" / "→ Santioni" / "→ ActiveFrame".
- Bio + foto potret hitam-putih di kanan bio.
- Tautan sosial + footer "© FEBBRAIO 2020" / "FOGLIO VENTI-VENTI".
- Urutan halaman: hero (nama + disc) — headline — daftar work — bio + potret — tautan sosial — footer.

## 3. Warna

- Latar pink pucat berdebu; teks putih.
- Disc hitam solid besar (tiga disc).
- Foto potret hitam-putih di kanan bio.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Nama hero memakai huruf outline raksasa, tipis.
- Daftar work dan bio memakai huruf serif besar, putih.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Satu kolom penuh lebar; hero nama raksasa memenuhi lebar viewport.
- Disc hitam besar mengambang di atas latar (satu di area hero, satu di kanan atas, satu di kanan bawah).
- Daftar work: satu tautan besar per baris.
- Bio: paragraf kiri, foto potret di kanan.
- Footer: tautan sosial + "© FEBBRAIO 2020" / "FOGLIO VENTI-VENTI".

## 6. Komponen

- H1 outline raksasa "luigi-de-rosa".
- Disc hitam besar (tiga disc).
- Tiga tautan work ("→ Raspberry", "→ Santioni", "→ ActiveFrame").
- Bio (6 paragraf).
- Foto potret hitam-putih.
- Tautan sosial: "→ x" / "→ github" / "→ linkedin" / "→ email".
- Footer: "© FEBBRAIO 2020" / "FOGLIO VENTI-VENTI".

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- H1: "luigi-de-rosa"
- "INTERACTIVE DIRECTOR BASED IN VICENZA, ITALY."
- "WILL FOLLOW A CURATED SELECTION OF WORKS:"
- Daftar work: "→ Raspberry" / "→ Santioni" / "→ ActiveFrame"
- Bio:
  - "Piacere, Julian Weber Press aka Julian Weber Press on the world wide web. i'm born in Benevento – south Italy, spring of 1993."
  - "got lucky to get an internet connection at young age, and even luckier to later transform my passion into my daily job."
  - "working with brands and agencies during the past 8 years I was able to collect some international recognition like Awwwards and FWA."
  - "I had chance to speak at internal conferences like JSConf, GROW Paris, Digital Design Days and various local meetups about javascript and front end development."
  - "i'm passionated about technology, creative development, animations, javascript and real-time graphic."
  - "currently working as interactive director at Active Theory."
- Tautan sosial: "→ x" / "→ github" / "→ linkedin" / "→ email"
- Footer: "© FEBBRAIO 2020" / "FOGLIO VENTI-VENTI"

## 8. Animasi

- Load: capture pertama halaman putih + garis pink tipis bergelombang; lalu latar pink + nama outline + disc hitam besar tumbuh/muncul dan bergerak.
- Scroll/disc warp: disc hitam besar bergerak saat scroll; teks yang lewat di bawah disc jadi putih + terpotong/warp.
- Hover 2× pada "Raspberry": panahnya jadi disc hitam solid + panah putih, sementara panah lain tetap tipis putih.
- Tidak ada video yang memutar. Tidak ada jam/counter. Tidak ada durasi animasi yang terukur dari observasi browser.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Status | Durasi / Easing |
| 1 | Load — halaman putih + garis pink tipis, lalu latar pink + nama outline + disc hitam besar tumbuh/muncul dan bergerak | Terverifikasi | tidak tercatat |
| 2 | Scroll/disc warp — disc hitam bergerak saat scroll, teks di bawah disc jadi putih + terpotong/warp | Terverifikasi | tidak tercatat |
| 3 | Hover "Raspberry" — panah jadi disc hitam solid + panah putih | BELUM TERAMATI | tidak tercatat |

Terverifikasi: 2 animasi. Belum teramati: 1 animasi.

## 9. Halaman kedua

- "Raspberry" — EKSTERNAL: x.com (dibuka dari tautan work "→ Raspberry").
- Halaman kedua GAGAL dibuka — teks verbatim yang terlihat di screenshot:
  - "This page isn't working"
  - "x.com is currently unable to handle this request."
  - "Access to x.com was denied"
  - "HTTP ERROR 403"
- Halaman kedua ini EKSTERNAL dan error — didokumentasikan saja, TIDAK dibangun di build.

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- CSS situs ini NOL transition/animation (lihat INSPEKSI TERMINAL pada prompt final) — semua gerakan (load, disc warp saat scroll, hover) digerakkan JS/canvas. Ukuran disc terukur (`.c-a` 60vw, `.c-b` 33.5vw, `.c-c` 30vw) tapi tanpa durasi — tidak ada durasi yang dipetakan ke §8A.
- Load: halaman disembunyikan sampai JS jalan (`html.js` opacity 0, latar putih) — di build, overlay putih + garis pink bergelombang tampil saat load lalu hilang saat halaman selesai dimuat; pertumbuhan disc tidak diberi durasi (durasi "tidak tercatat" di §8A).
- Scroll/disc warp: di build, disc bergerak mengikuti posisi scroll dengan kecepatan berbeda per disc (JS, tanpa durasi); teks yang tertutup disc jadi putih + miring (warp) via JS.
- H1 "luigi-de-rosa" terpotong di atas screenshot — teks lengkapnya diketahui dari HTML mentah ("Luigi-De-Rosa"); di build tampil penuh sebagai huruf outline raksasa.
- Foto potret hitam-putih di kanan bio memakai placeholder berlabel "[Foto] ..." — bukan foto asli.

## 12. Yang TIDAK direplika / tidak teramati

- Halaman case study work (Raspberry / Santioni / ActiveFrame): tidak ada yang teramati — tautan "Raspberry" membuka x.com yang 403 ERROR — tidak dibangun.
- Halaman kedua x.com (403 ERROR) — eksternal, didokumentasikan di §9, tidak dibangun.
- Tidak ada cookie modal, pop-up, atau chat widget yang terlihat di screenshot; tidak ada yang dibangun.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 28 Nov 2026 ~05:00–05:10 Makkah (cara Moy: curl homepage + unduh CSS + bedah python3). Homepage HTTP 200, 5.481 byte, waktu curl 0,46 detik. CSS: 1 file — `main.c243b2bb.css` (3.624 byte). Inline `<style>`: 0. Inline `style="..."`: 1 (`z-index:-1;position:relative;` pada wrapper div bg/discs).

- Transition/animation: TIDAK ADA SAMA SEKALI di CSS (0 deklarasi `transition`/`animation`). Keyframes: tidak tercatat. Semua gerakan (load, disc warp saat scroll, hover) digerakkan `main.7d2e75ad.js` (dirujuk HTML, TIDAK diunduh — di luar cakupan terminal: hanya CSS yang diperintahkan).
- `html.js { opacity: 0; background: #fff }` — halaman disembunyikan sampai JS jalan (fade-in load digerakkan JS).
- Disc hitam (elemen animasi utama) — murni CSS statis, tanpa animasi:
  - `.c-a` — `width: 60vw; height: 60vw; top: 17.6vw; left: 9.5vw; position: absolute; background: #000; border-radius: 50%`.
  - `.c-b` — `width: 33.5vw; height: 33.5vw; top: -14.6vw; right: -8.6vw; position: absolute; background: #000; border-radius: 50%`.
  - `.c-c` — `width: 30vw; height: 30vw; top: 68vw; right: 2vw; position: absolute; background: #000; border-radius: 50%`.
  - `.bg` — `position: fixed; top: 0; left: 0; width: 100%; height: 100vh; background: #e3cdd3`.
  - `canvas { z-index: -1 }` — ada elemen canvas (animasi kemungkinan canvas/JS).
- `.tada-wrapper { display: block; overflow: hidden; white-space: nowrap }`; `.tada-content { display: inline-block; will-change: transform }` — disiapkan untuk transform JS, tanpa durasi CSS.
- Font: `feijoa` (display serif, `@font-face` woff2/woff/eot `feijoa-web-display`); `untitled` (sans, `@font-face` `untitled-sans-web-medium`); body `font-family: feijoa, serif`; `h2, h3` `untitled, sans-serif`.
- Warna token (hex): `#e3cdd3` (2×, bg pink), `#000` (3×, disc), `#fff` (2×, teks).
- Breakpoint: `@media screen and (min-width: 600px)`, `800px`, `900px`, `1100px`, `1400px`.
- Border-radius: `50%` (2×, disc).
- Ukuran teks: `h1` `16.78979vw` (letter-spacing -.08vw, line-height 1); `h2` `7.3vw`; `h3` `3.5vw`; works `7vw`; bio `3.4vw` (→ `2vw` @600px, `1.4vw` @900px, `1.2vw` @1100px, `1vw` @1400px); social `4vw` (→ `18px` @600px); footer `3.5vw` (→ `2vw` @600px, `1.5vw` @800px); `1.2vw`, `1.4vw`, `1.5vw`, `2vw`.
- H1: `<h1>Luigi-De-Rosa</h1>` (tanpa class; CSS `h1` langsung). Container/grid: TIDAK ADA class container/grid (`<main>` > `<header>` > `<section class="works">` / `<section class="bio">` > `<footer>`).
- CATATAN PEMETAAN §8A: (1) load — tidak ada kandidat CSS (CSS 0 animasi; ukuran disc terukur tapi tanpa durasi). (2) scroll/disc warp — tidak ada kandidat CSS (tidak ada nilai durasi/easing). (3) hover "Raspberry" — tidak ada kandidat CSS (tidak ada aturan `:hover` di CSS sama sekali).
