# Spesifikasi Replika 1:1 — Ridgeline 86 — https://ridgeline86.example

Gabungan No. 640 (DPS batch 88, Mobbin; DPS #440). Diobservasi live 28 Nov 2026, browser cloud Environment 1 dan Environment 2, desktop, homepage dimuat 2× di tiap environment (load pertama dan reload), di-scroll atas-bawah dan kembali, hover 2×, tombol "Australia" diklik 3× total (2× Env 1, 1× Env 2). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Tidak ada cookie notice yang terlihat.

## 1. Identitas

- Nama situs: Ridgeline 86
- URL: https://ridgeline86.example
- Jenis: halaman pemilih region (region selector) — satu halaman, tanpa style yang termuat.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie notice terlihat.

## 2. Struktur

- Logo "Ridgeline 86" di atas kiri, link "Login" di atas.
- H1 "Welcome to Ridgeline 86", teks "Select where you're trading from.", daftar bullet berisi tombol "Australia" dan "New Zealand".
- Gambar pie-chart metalik perak 3D di kiri bawah.
- Footer di bawah: "Footer", "Made in Australia", "Sydney, Australia", "Copyright © 2026 Ridgeline 86.", "All rights reserved."
- Urutan halaman: logo + "Login" — H1 — teks pemilih region — tombol "Australia" / "New Zealand" — gambar pie-chart — footer. Tidak ada section lain.

## 3. Warna

- Halaman tampil TANPA style di kedua environment: teks hitam polos di latar putih, tombol default abu-abu dengan border abu-abu, link "Login" biru bergaris bawah.
- Logo "Ridgeline 86": teks putih di persegi hitam miring.
- Gambar pie-chart metalik perak 3D.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Teks hitam polos, tampilan default browser (tanpa font situs yang termuat).
- "Login" biru bergaris bawah (link default browser).
- Logo "Ridgeline 86" teks putih di persegi hitam miring.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Satu kolom teks hitam polos di latar putih, tanpa layout multi-kolom, tanpa latar berwarna, tanpa header/nav yang ter-style.
- Daftar bullet untuk pilihan region.
- Gambar pie-chart besar di kiri bawah.
- Footer polos di bawah setelah scroll.

## 6. Komponen

- Logo "Ridgeline 86" (teks putih di persegi hitam miring).
- Link "Login" (biru bergaris bawah, atas halaman) — hanya di-hover, TIDAK diklik.
- H1 "Welcome to Ridgeline 86".
- Teks "Select where you're trading from."
- Daftar bullet: tombol "Australia" dan tombol "New Zealand" (tombol default abu-abu).
- Gambar pie-chart metalik perak 3D sebagai placeholder gambar.
- Footer: "Footer" / "Made in Australia" / "Sydney, Australia" (miring) / ikon sosial / "Copyright © 2026 Ridgeline 86." / "All rights reserved."

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Logo: "Ridgeline 86"
- Atas: "Login"
- H1: "Welcome to Ridgeline 86"
- "Select where you're trading from."
- Pilihan region: "Australia" / "New Zealand"
- Footer: "Footer" / "Made in Australia" / "Sydney, Australia" / "Copyright © 2026 Ridgeline 86." / "All rights reserved."

## 8. Animasi

- Tidak ada animasi yang terlihat selama load, scroll, hover, maupun klik "Australia" di kedua environment.
- Hover 1 — "Australia": tidak ada perubahan terlihat di screenshot.
- Hover 2 — "Login" (hover saja, tidak diklik): tidak ada perubahan terlihat di screenshot; link sudah biru bergaris bawah sejak awal.
- Di Env 2, hover "New Zealand" juga tidak ada perubahan terlihat.

### 8A. Daftar per-animasi

1. Hover — tombol — "Australia" — BELUM — tidak tercatat — Tanpa perubahan terlihat
2. Hover — link — "Login" — BELUM — tidak tercatat — Tanpa perubahan terlihat
3. Load — halaman — unstyled + tombol region mati — BELUM — tidak tercatat — Kegagalan render, bukan animasi

Terverifikasi: 0 animasi. BELUM: 3 animasi.

## 9. Halaman kedua

- TIDAK ada halaman kedua yang bisa dibuka. Tombol "Australia" diklik 3× total (2× Env 1, 1× Env 2) — mati, tidak navigasi; URL tetap https://ridgeline86.example dan halaman tidak berubah.
- "Login" hanya di-hover, TIDAK diklik.
- Tidak ada view kedua yang dibangun di build.

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- RENDER UNSTYLED DI KEDUA ENV: Env 1 DAN Env 2 (masing-masing 2× load) menampilkan halaman TANPA style: teks hitam polos di putih, tombol default abu-abu, link "Login" biru bergaris bawah, daftar bullet Australia/New Zealand. Build dibuat APA ADANYA seperti itu — tanpa style situs, hanya struktur HTML polos.
- Penyebab terkonfirmasi inspeksi terminal: stylesheet utama `e0063ec124f71271.css` mengembalikan HTTP 404 (file tidak ada di server) — browser tidak punya CSS untuk dipakai. Bukan blokir terminal (tidak ada 403/429/520).
- Tombol "Australia" diklik 3× total — mati, tidak navigasi. Build memakai tombol yang tidak melakukan apa-apa saat diklik.
- Gambar logo dan gambar pie sempat di-flag gagal load di reload Env 1, tapi terlihat di sebagian besar screenshot — gambar pie-chart dibangun sebagai placeholder gambar dengan label; logo "Ridgeline 86" dibangun sebagai teks putih di persegi hitam miring.
- Tidak ada stand-in untuk situs ini (tidak ada animasi yang dibangun).
- Tidak ada form yang diisi; "Login" tidak diklik.

## 12. Yang TIDAK direplika / tidak teramati

- Tidak ada cookie notice di situs ini — tidak ada teks cookie yang dicatat.
- Tidak ada halaman kedua — tidak ada yang dibangun sebagai view kedua.
- Tidak ada teks lain dari page data/HTML mentah yang dibangun; hanya teks dari screenshot.
- Style situs yang seharusnya (dari stylesheet yang 404) — tidak teramati dan tidak dibangun; halaman dibangun unstyled apa adanya.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 28 Nov 2026 ~14:38–15:00 WIB (cara Moy: curl homepage + unduh CSS + bedah python3). Homepage HTTP 200, 32.006 byte. Cek silang curl: "Welcome to Ridgeline 86" 1×, "Select where" 1×, "Australia" 1×. TERINSPEKSI SEBAGIAN — CSS utama 404 (penyebab unstyled, lihat di bawah).

- CSS: 2 `<link rel="stylesheet">` (masing-masing diduplikasi di HTML):
  - `/_next/static/css/e0063ec124f71271.css` → **HTTP 404** (26.913 B; bodinya halaman HTML 404 Next.js, `"title":"Page Not Found"`, bukan CSS). File stylesheet utama TIDAK ADA di server.
  - `/_next/static/css/027d92b068b2b136.css` → HTTP 200 (3.285 B) — hanya CSS komponen `NavDrawerV2` (dialog/drawer).
  - 2× `<style>` inline (4.223 B, Emotion; transisi `200ms`/`0ms`). 5 atribut `style=` inline. 13 file JS (Next.js + `pages/region-*.js`).
- Ini menjelaskan observasi browser: halaman tampil unstyled di kedua env karena stylesheet utama yang dirujuk homepage mengembalikan 404 — browser tidak punya CSS untuk dipakai. Bukan blokir terminal (tidak ada 403/429/520; respons 404 datang langsung, tanpa retry).
- Durasi terukur (css2, NavDrawerV2 — komponen dialog, tidak teramati di homepage): `transition:opacity .4s ease` (dialog + backdrop), `transition:opacity .8s ease .1s` (backdrop saat `[open]`), `transition:opacity .4s ease .3s, translate .4s ease .3s` (konten drawer), `transition:opacity .5s ease .5s` (footer drawer), `transition:transform .3s ease` (chevron, `rotate(180deg)` saat open), `transition:grid-template-rows .3s ease`. Tanpa keyframes. Easing: `ease` ×15, `cubic-bezier(0.4,0,0.2,1)` ×4. Font/warna: tidak ada `@font-face`/hex di css2 (variabel `--altera-*` ×13). Breakpoint: `1024px` ×8, `0px` ×7, `1280px` ×3, `600px` ×1. (Nilai `2.484s` yang sempat muncul berasal dari bodi HTML 404 di css1, bukan CSS — abaikan. `9627s` adalah nama class `.css-1i9627s`, bukan durasi.)
- CATATAN PEMETAAN §8A: r1 hover "Australia" tanpa perubahan — BELUM, tanpa kandidat. Tidak ada CSS hover terukur (stylesheet utama hilang). r2 hover "Login" tanpa perubahan — BELUM, tanpa kandidat. Sama. r3 halaman unstyled + tombol region mati — BELUM. Penyebab terminal terukur: stylesheet utama `e0063ec124f71271.css` HTTP 404 (lihat di atas). Nilai dialog css2 (`.4s`/`.8s`/`.3s`/`.5s`) adalah terminal-only untuk komponen yang tidak teramati — jangan dipetakan ke r3.
