# Prompt Replika 1:1 — Studio Curriculum West — https://studiocurriculumwest.example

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

# Spesifikasi Replika 1:1 — Studio Curriculum West — https://studiocurriculumwest.example

Gabungan No. 517 (DPS batch 64, OnePageLove). Diobservasi live 28 Nov 2026 ~03:07–03:11 Makkah, cloud Env 1, viewport 1919×998. Homepage dimuat 2× (load awal + reload), di-scroll atas–bawah, hover 2× pada ikon kunci, satu halaman kedua dibuka (Basilisk Labs, eksternal). Tidak ada form yang diisi, tidak ada login. Tidak ada cookie modal dan tidak ada age gate yang terlihat di screenshot.

## 1. Identitas

- Nama situs: Studio Curriculum West
- URL: https://studiocurriculumwest.example
- Jenis: situs personal satu halaman (profil peneliti AI), tanpa scroll, + halaman kedua eksternal (Basilisk Labs).
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie modal yang terlihat.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Satu halaman hitam penuh; latar kota wireframe/circuit isometrik gelap dengan garis tipis biru bercahaya, titik-titik merah kecil, dan garis grid diagonal samar.
- Semua teks putih, terpusat, huruf sans tipis/ringan.
- Heading "Studio Curriculum West" sangat besar huruf kapital tipis dalam dua baris.
- Tidak ada nama font yang dicatat; tidak ada kode hex yang dicatat.

## 3. Header dan navigasi

- Tidak ada menu navigasi, tidak ada tombol, tidak ada footer.
- Kiri atas, setelah typing selesai: badge kecil "One Page Love" / "Site of the Day" / "SOTD".

## 4. Hero

- Heading yang diketik: "Studio Curriculum West" dalam dua baris.
- Tiga baris yang diketik, masing-masing diawali "- ":
  - "- AI Systems Researcher & Architect @ Basilisk Labs" ("Basilisk Labs" digarisbawahi, sebuah tautan)
  - "- Autonomous agents, verification & adaptive systems"
  - "- Persistent memory, shared context & collective intelligence"
- Kiri bawah, setelah typing selesai: lima ikon outline putih kecil sebaris — LinkedIn, GitHub, Telegram, email, dan ikon kalender/pertemuan.
- Tidak ada harga/angka yang terlihat.

## 5. Isi homepage

- Homepage hanya berisi hero di atas: heading + tiga baris + badge + lima ikon. Tidak ada section lain.

## 6. Footer

- Tidak ada footer.

## 7. Halaman kedua — Basilisk Labs, https://studiocurriculumwest.example (via "Basilisk Labs") — EKSTERNAL, didokumentasikan, TIDAK dibangun

- Halaman krem/off-white, headline serif hitam besar: "Inspectable work. Inspectable cognition."
- Bar atas: "Basilisk Labs" dengan tanda heksagon oranye kecil di kiri dan, di kanan, toggle "X-RAY" yang menunjukkan "OFF" plus tautan "WORK", "MANIFESTO", "GITHUB", "CONTACT".
- Teks intro yang terlihat: "Local-first infrastructure for autonomous agents whose work, cognition, and evolution must remain inspectable over time."
- Di bawahnya, teks isi yang diawali: "Autonomous agents are becoming persistent actors. They remember, plan, act through tools, accumulate commitments, and increasingly modify the context through which they will act next."
- Kotak privasi menutupi kiri bawah halaman kedua ini (lihat bagian 12).

## 8. Animasi

- Saat load: heading dan tiga baris "- " mengetik huruf per huruf, dengan kursor "/" terlihat di tengah pengetikan (terlihat "Studio Curriculum West SMIRN" dan "- Autonomous agents, v" [terpotong] saat mengetik).
- Kontinu / saat load: latar kota wireframe/circuit isometrik bergerak/pan perlahan dan bercahaya — komposisinya bergeser antar screenshot.
- Setelah typing selesai: badge "One Page Love" dan lima ikon kiri bawah muncul/fade in — keduanya tidak ada di screenshot reload saat mengetik.
- Hover 2× pada ikon LinkedIn dan GitHub: tidak ada perubahan warna atau ukuran yang terlihat di screenshot.
- Scroll ke bawah/atas tidak mengubah apa pun — halaman tanpa konten scroll.

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Ketik huruf per huruf heading + tiga baris "- ", kursor "/" terlihat | Load, hero | Terverifikasi | H1 546 ms; baris 1 510 ms; baris 2 520 ms; baris 3 549 ms (stagger 100 ms, easeOutCubic) + intro-line 0,5 detik cubic-bezier(.16,1,.3,1) |
| 2 | Latar kota wireframe/circuit isometrik bergerak/pan + bercahaya | Kontinu/load, latar penuh | Terverifikasi | tidak tercatat |
| 3 | Badge "One Page Love" + 5 ikon kiri bawah muncul setelah typing selesai | Setelah typing, badge + ikon | Terverifikasi | badge 0,35 detik, ikon 0,25 detik cubic-bezier(.16,1,.3,1) (jeda 180 ms) |
| 4 | Hover ikon LinkedIn/GitHub | Hover, ikon sosial | BELUM TERAMATI (tanpa perubahan terlihat) | tidak tercatat |

Terverifikasi: 3 animasi. Belum teramati: 1 animasi.

## 9. Alur

Homepage (satu layar, tanpa scroll): badge "One Page Love" / "Site of the Day" / "SOTD" (kiri atas, setelah typing) — heading "Studio Curriculum West" — tiga baris "- " (tautan "Basilisk Labs" di baris pertama) — lima ikon sosial kiri bawah (setelah typing). Halaman kedua eksternal Basilisk Labs didokumentasikan di bagian 7 dan TIDAK dibangun.

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Latar asli adalah video loop (webm/mp4), bukan animasi CSS — tidak ada durasi keyframe untuk pan/glow di CSS (lihat section INSPEKSI TERMINAL). Build memakai latar statis (garis grid diagonal + titik-titik) dengan pan lambat stand-in; durasi pan stand-in bukan nilai situs dan tidak diklaim sebagai nilai situs. Durasi latar §8A baris 2 tetap "tidak tercatat".
- Efek ketik di build memakai durasi terukur dari inspeksi terminal (H1 546 ms, baris 510/520/549 ms, stagger 100 ms, easeOutCubic) dengan kursor "/" selama mengetik; tiap baris juga memakai intro-line 0,5 detik cubic-bezier(.16,1,.3,1).
- Badge muncul 0,35 detik dan ikon 0,25 detik cubic-bezier(.16,1,.3,1) setelah typing selesai, dengan jeda 180 ms — sesuai nilai terukur terminal.
- KONTRADIKSI DUA ARAH — hover ikon sosial: (a) observasi browser TIDAK melihat perubahan apa pun saat hover 2× pada ikon LinkedIn dan GitHub, sehingga §8A baris 4 tetap BELUM TERAMATI dan durasinya "tidak tercatat"; (b) inspeksi terminal MENGUKUR transisi hover ikon 0,25 detik (naik 2px + glow), sehingga build MEMBANGUN state hover itu (naik 2px + glow). Kedua arah dicatat apa adanya tanpa direkonsiliasi: nilai hover 0,25 detik HANYA ada di section INSPEKSI TERMINAL, TIDAK masuk §8A.
- Ikon sosial dibangun sebagai karakter/teks (bukan glyph Font Awesome asli); ikon kalender/pertemuan adalah ikon generik.
- Tautan "Basilisk Labs" di build tidak membuka halaman apa pun (halaman kedua eksternal, tidak dibangun); teksnya tetap digarisbawahi seperti di situs asli.
- Tidak ada scroll di build: halaman satu layar penuh setinggi viewport.

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Kotak privasi di halaman kedua (Basilisk Labs): heading "Privacy & analytics", teks diawali "With your permission, Basilisk Labs uses Google Analytics to understand visits and project interest.", tombol "Reject analytics" dan "Allow analytics", dan baris "Analytics is off." — tidak ada tombol yang diklik, sesuai aturan penugasan.
- Tidak ada cookie modal, pop-up, atau chat widget di homepage Studio Curriculum West

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://studiocurriculumwest.example — dicek terminal 28 Nov 2026 ~03:12 Makkah, homepage HTTP 200, 8.534 byte.
- File CSS (2 file): `css/background.css?v=1e9efa267e29` — 2.228 byte; `css/home.css?v=d3deeee40054` — 4.769 byte. JS pendukung (diunduh untuk memetakan typing, karena durasinya di JS): `js/home.js` 6.629 byte, `js/background.js` 1.835 byte.
- Durasi (CSS):
  - `animation: intro-line .5s cubic-bezier(.16, 1, .3, 1) var(--intro-delay, 0ms) both` — tiap baris `[data-scramble]`, delay per baris `--intro-delay` = indeks × 100ms (stagger 100ms, di-set JS).
  - `transition: opacity .25s ease, transform .25s cubic-bezier(.16, 1, .3, 1)` — `.link-bottom` (baris 5 ikon sosial).
  - `transition: opacity .35s ease, transform .35s cubic-bezier(.16, 1, .3, 1)` — `.opl` (badge One Page Love, `translateX(-120%)` → 0).
  - `transition: color .25s ease, text-shadow .25s ease, filter .25s ease, transform .25s ease` — ikon sosial (hover: `translateY(-2px)` + glow `text-shadow: 0 0 16px #ffffffe6`).
  - `transition: color .2s ease, text-shadow .2s ease` — tautan `a` (hover: glow `0 0 1ex #fff, 0 0 4px #fff`).
- Durasi (JS, terukur dari `home.js`): efek ketik = scramble per huruf; rumus `duration = jumlah_karakter × Number(data-scramble)` (ms/karakter), reveal mengikuti `easeOutCubic`, huruf yang belum muncul kadang menampilkan glitch `·` atau `/` (probabilitas 12%, 3 huruf berikutnya) — inilah kursor `/` yang terlihat saat mengetik. Nilai `data-scramble` di HTML: 42, 10, 10, 9 (ms/karakter, urut H1 lalu 3 baris):
  - H1 "Studio Curriculum West": 13 karakter × 42ms = 546ms
  - Baris 1 "- AI Systems Researcher & Architect @ Basilisk Labs": 51 × 10ms = 510ms
  - Baris 2 "- Autonomous agents, verification & adaptive systems": 52 × 10ms = 520ms
  - Baris 3 "- Persistent memory, shared context & collective intelligence": 61 × 9ms = 549ms
  - Stagger antar baris 100ms; total intro ≈ 300ms + 549ms ≈ 850ms; setelah typing selesai, jeda `setTimeout(done, 180)` = 180ms lalu badge `.opl` muncul.
- Easing: `cubic-bezier(.16, 1, .3, 1)` (intro-line + transisi badge/ikon), `ease` (8×), `linear` (1×), JS `easeOutCubic` (1 − (1−t)³) untuk reveal huruf.
- Keyframes: `@keyframes intro-line` 1×: `from { opacity: 0; transform: translate3d(0, 8px, 0); filter: blur(3px); }` → `to { opacity: 1; transform: none; filter: none; }`.
- Font: Dosis (`@font-face`, woff2, weight 300–700) — `font-family: Dosis, "Helvetica Neue", "Lucida Grande", Arial, Verdana, sans-serif`; HomeIcons (ikon, 7 glyph Font Awesome 4.7).
- Warna (hex): #fff (7×), #ffffffe6 (3×, ikon sosial), #000 (2×, latar), #0003, #0000. Latar: hitam penuh; vignette `box-shadow: inset 0 0 120px rgb(0 0 0 / 75%)`; scanlines `repeating-linear-gradient(#0003 0 1px, #0000 3px 4px)`, opacity .25; tint video `rgb(0 0 0 / 25%)`.
- Breakpoint: `@media (max-width: 667px)` (2×) — di mobile badge `.opl` disembunyikan, H1 64px, baris `clamp(.75rem, 3.6vw, 1.2rem)`.
- Radius: tidak ada `border-radius` di CSS.
- Ukuran teks: H1 `clamp(3.5rem, 10vw, 8rem)` (desktop), 64px (mobile); baris `clamp(1.2rem, 2.2vw, 2rem)`; ikon sosial 32px; root 16px. H1 `font-weight: 200`, `line-height: 1`.
- H1 / container / grid: `#message` `max-width: 600px`, `min-height: 240px`, margin auto; `#container` flex `align-items: safe center`, `min-height: 100vh`; tidak ada grid. Badge `.opl` 92×48px, `position: fixed; top: 5%; left: 0`.
- Latar: BUKAN animasi CSS — video `<video data-background-video>` (`assets/bg-Bpua6mD9.webm` / `assets/bg-CV_9ZfKr.mp4`), autoplay loop, diulang manual saat `ended`/`timeupdate`; `prefers-reduced-motion: reduce` mematikan video + semua animasi/transisi.
- Pemetaan §8A: (1) typing TERPETAKAN — 546ms / 510ms / 520ms / 549ms (ms/karakter 42/10/10/9, stagger 100ms/baris, easeOutCubic) + `intro-line .5s cubic-bezier(.16, 1, .3, 1)`; (2) latar video: tidak tercatat (video loop, bukan CSS); (3) badge/ikon muncul TERPETAKAN — badge .35s, ikon .25s, jeda 180ms; (4) hover ikon .25s ease (`translateY(-2px)` + glow) — transisi ada meski observasi tidak melihat perubahan; nilai ini TERMINAL-ONLY, tidak masuk §8A.
