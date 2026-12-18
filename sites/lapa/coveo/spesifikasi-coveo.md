# Spesifikasi Replika — Vespera 30 (#820)

- **Sumber:** Lapa
- **URL asli:** https://vespera30.example
- **Judul halaman (tab browser):** Vespera 30 — An Audio/Visual Project
- **Tanggal observasi:** 28 Nov 2026 (Agot, observasi visual langsung via browser + inspeksi terminal)
- **Slug folder:** `lapa/Vespera 30/`

## 1. Gambaran umum

Situs musik/audio-visual Vespera 30. Latar putih gading, teks hitam, aksen oranye #fe5416. Tipografi besar dan rapat, aliran vertikal satu kolom dengan area kosong yang lebar. Hero menampilkan siluet oranye, sampul album dalam busur melengkung, dan tulisan skrip samar "these are my stories". Tidak ada harga, tidak ada cookie banner, tidak ada video maupun iframe.

## 2. Struktur halaman (index)

1. **Hero**: H1 "Vespera 30"; subtitle "An Audio/Visual Project"; status "PREVIEWING"; judul track "{TRACK.TITLE}"; waktu "0:00 / 0:00"; tombol "Play/Pause Audio". Di build, audio preview adalah panel berlabel dengan tombol yang hanya mengganti label (BUKAN player audio). Tulisan skrip samar "these are my stories".
2. **Intro**: H2 "ALL RELEASES — ORDERED BY NEWEST FIRST"; H3 "THE ART OF SONIC AND VISUAL Storytelling".
3. **Discography**: H3 "DISCOGRAPHY The complete works". 11 rilisan (terbaru dulu):
   - 011 HOLD OUT HOPE — 2026 / SINGLE
   - 010 A LITTLE BIT OF GRACE — 2025 / SINGLE
   - 009 LULLABY (FOR MY LITTLE ONES) — 2025 / SINGLE
   - 008 WHERE DO I GO FROM HERE? — 2025 / SINGLE
   - 007 A DAY WE WILL NEVER FORGET — 2025 / SINGLE
   - 006 THE BEAUTIFUL END — 2024 / EP
   - 005 LOVE'S LULLABY — 2024 / SINGLE
   - 004 HAIKU — 2023 / SINGLE
   - 003 A MEDITATION FOR THOSE WHO NEED IT — 2023 / SINGLE
   - 002 THE SLEEPOVER CLUB — 2023 / SINGLE
   - 001 MY DREAMS OF YOU — 2023 / SINGLE
   Masing-masing rilisan dibangun sebagai kartu berlabel dengan panel placeholder sampul (bukan `<img>`).
4. **Testimoni**: nama saja, huruf kapital — NILE RODGERS, JONATHAN HAY, LINDSEY STIRLING, GREG J. WALKER, PETER ASHER. Teks kutipan TIDAK dibangun.
5. **Credits**: H2 "CREDITS"; H3 "ACKNOWLEDGEMENTS". "A project by" Connell McCarthy; "Designed & Developed by" Bo & Co Studio; "Thanks for reading this, not many people do."
6. **Footer**: "© 2014-2026 Vespera 30 Music", "All Rights Reserved", "Credits", "Licensing Inquires" [sic — dipertahankan], "Press Kit".

## 3. Halaman sub (pricing / about / blog / contact / careers)

Kelima sub-path menampilkan 404 yang IDENTIK: tanpa H1; H2 "CREDITS"; H3 "404 – PAGE NOT FOUND"; copy yang diringkas (halaman tidak ada atau mungkin tidak pernah ada; menawarkan lagu yang belum selesai / belum dirilis; tautan "Unreleased Music"); ikon kecil abu-abu mirip folder; halaman pucat besar yang sebagian besar kosong; footer tetap tampil. Dibangun persis seperti itu.

## 4. H1 per halaman

| Halaman | H1 |
|---|---|
| index | Vespera 30 |
| pricing | — (tidak ada, 404) |
| about | — (tidak ada, 404) |
| blog | — (tidak ada, 404) |
| contact | — (tidak ada, 404) |
| careers | — (tidak ada, 404) |

## 5. Warna, font, ukuran (terukur dari HTML/CSS mentah)

- Latar: #ffffff / #eeeeee; teks: #000 / #1d1812; sekunder: #524d46; aksen: #fe5416.
- Font: "Eiko", "Inter". Judul hero (.title): font-size 1em (relatif terhadap ukuran dasar hero).
- Animasi hero H1 (inline): --animation-duration: 2s; --animation-delay: 0.5s (fadeUp).
- Breakpoint: max-width 768px (61×), min-width 768px (2×). Prefers-reduced-motion: tidak ada aturan.

## 6. Video / iframe / gambar

- 0 tag `<video>`, 0 `<iframe>` di HTML mentah. 1 elemen `<audio>` di HTML mentah (dengan source mp3) — tidak teramati sebagai player di konten halaman browser; di build diganti panel berlabel "PREVIEWING".
- Gambar: 14 ter-decode, 0 pending / 0 unavailable setelah reload. Gambar sampul album dibangun sebagai panel berlabel, bukan `<img>`.

## 7. Cookie / harga

- Tidak ada cookie banner. Tidak ada harga. String "production.26-322.4a17cdf" yang muncul di konten halaman TIDAK dibangun (artefak build/deployment, seperti request ID).

## 8. Animasi

### §8A

| No | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | Busur sampul album (rotasi) | 120 detik | linear | terverifikasi |
| 2 | Vinyl record spin | 3 detik | linear | terverifikasi |
| 3 | Pulse | 2 detik / 4 detik | linear / ease | terverifikasi |
| 4 | Ring pulse | 2 detik | cubic-bezier(0.5,1,0.89,1) | terverifikasi |
| 5 | Popup | 0.55 detik | cubic-bezier(0.34,1.56,0.64,1) | terverifikasi |
| 6 | Hero fadeUp (H1) | 2 detik (+ delay 0.5 detik) | tidak tercatat | terverifikasi |
| 7 | Transisi umum (CSS) | 0.2–1 detik | ease | terverifikasi |
| 8 | Audio preview player (0:00 / 0:00) | belum diputar (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 9 | Loading indicator (keyframe di CSS) | 1 detik | linear | terverifikasi |
| 10 | Gambar homepage | 14 ter-decode, 0 pending / 0 unavailable | tidak tercatat | terverifikasi |

- **§8A: 10V / 0B / 0X — filled 17/20**
- Nilai terminal: keyframe spin (120s linear infinite — busur sampul, --itemCount: 22), spinMobile 120s, recordSpin 3s linear infinite, pulse 2s linear / 4s ease, ringPulse 2s cubic-bezier(0.5,1,0.89,1), popup 0.55s cubic-bezier(0.34,1.56,0.64,1), loadingIndicator 1s linear infinite, swiper-preloader-spin 1s linear infinite; keyframe lain: bars, grained, script-write. Easing tersering: ease 133×, cubic-bezier(0.34,1.56,0.64,1) 9×. Transisi: .2s–1s.

## 9. Perbedaan / catatan

- Audio preview dibangun sebagai panel berlabel dengan tombol "Play/Pause Audio" yang hanya mengganti label — bukan player audio (tidak ada elemen `<audio>` di build).
- "Licensing Inquires" [sic] dipertahankan apa adanya.
- String "production.26-322.4a17cdf" tidak dibangun.
- Testimoni: hanya nama; teks kutipan tidak ditulis ulang.
- 404: copy diringkas dari laporan, bukan kutipan verbatim; H2 "CREDITS" dan H3 "404 – PAGE NOT FOUND" dibangun sesuai observasi.

## 10. File yang dibangun

`spesifikasi-coveo.md`, `prompt-final-coveo.md`, `laporan-beda-coveo.md`, `index.html`, `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html`, `style.css`, `script.js`.

## 11. Sumber & konflik

- Laporan inspeksi visual batch 164 (observasi Agot, 28 Nov 2026).
- Inspeksi terminal: homepage 61,040 byte; 2 file CSS (style.css 57,768 + swiper 20,755 = 78,523 karakter); 2 `<h1>` di HTML mentah — satu berada DI DALAM komentar HTML di nav (tidak dirender), satu H1 live "Vespera 30" di hero; 0 `<video>`, 0 `<iframe>`, 0 "cookie", 0 "loader", 0 "USD".
- Tidak ada konflik material: H1 live efektif = 1, konsisten dengan observasi browser.
