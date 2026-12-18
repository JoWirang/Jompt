# PROMPT FINAL — Stackline Group (#671)

Replikasi 1:1 situs https://stacklinegroup.example berdasarkan laporan inspeksi visual batch 135 dan inspeksi terminal di bawah. Bangun homepage + 5 sub-halaman (pricing, about, blog, contact, careers) persis seperti yang teramati: homepage 8 section dengan H1 "The most fun way to learn languages, chess, and more!", tombol "GET STARTED" dan "I ALREADY HAVE AN ACCOUNT", strip 41 bahasa dengan panah "<" ">", footer lime dengan 5 kolom + daftar bahasa; /pricing adalah halaman Error 404 ("Duo has some bad news", "This page does not exist."); /about dengan H1 "OUR MISSION" dan 6 kartu produk; /blog tanpa H1 dengan artikel unggulan dan 3 kartu artikel; /contact adalah section kontak di stacklinegroup.example (tanpa H1 di tampilan atas); /careers dengan H1 "OUR MISSION", tombol "VIEW OPEN JOBS" dan panel video berlabel. JANGAN membangun <h1> di halaman tanpa H1 live (blog, contact). JANGAN mengarang testimoni/kutipan. 0 <video>, 0 <img>, 0 inline <script> — gambar/foto diganti panel berlabel. Header dibangun statis (sticky TIDAK terverifikasi). Tidak ada harga di mana pun — jangan bangun harga.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN
| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
| B1 | Perubahan kontrol kanan header | Scroll | "SITE LANGUAGE: ENGLISH" diganti tombol hijau "GET STARTED" setelah scroll pertama; header tidak terlihat di screenshot tengah | position:fixed 7× di CSS; aturan sticky tidak terverifikasi observasi | BELUM terverifikasi |
| V1 | Gambar loading-in | Load / Scroll | 14 gambar pending di load pertama, lalu ter-decode setelah scroll pertama | 0 elemen loader/spinner di HTML mentah | Terverifikasi |
| V2 | Thumbnail video Careers loading | Load | Thumbnail video partly grey (680 × 382 px, pending) saat capture | 0 <video> di HTML mentah; video dirender JS | Terverifikasi |
| V3 | Language strip | Klik / Scroll | Strip 41 bahasa dengan panah "<" ">" di ujung | 0 "marquee" di CSS; strip digerakkan JS | Terverifikasi |
| X1 | Loader / spinner homepage | Load | Tidak ada loader/spinner di momen capture | 0 elemen loader/spinner di HTML mentah | TIDAK ada |
| X2 | Dialog cookie | Load | Tidak ada dialog cookie di halaman mana pun | 1 sebutan "cookie" di HTML mentah (skrip OneTrust otSDKStub.js); dialog tidak pernah tampil | TIDAK ada |
| V4 | Reload scroll restoration | Load | Setelah reload posisi scroll kembali ke footer | posisi scroll setelah reload digerakkan browser (scroll restoration); tanpa nilai durasi di CSS | Terverifikasi |
| B2 | Video (Careers) | Load | Player/thumbnail video di bawah "VIEW OPEN JOBS", tidak memutar di still view | 0 <video> di HTML mentah; autoplay/muted/loop tidak tercatat | BELUM terverifikasi |

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Homepage: 11.230 byte, 11.219 karakter, shell JS — 0 <h1>, 0 <title>, 0 <video>, 0 loader/spinner di HTML mentah; H1 dirender JS (tidak ada di HTML mentah). 1 sebutan "cookie" (skrip OneTrust otSDKStub.js).
- CSS: 2 file dari d35aaqx5ub95lt.cloudfront.net — 4779-c36ad395.css 59.854 karakter, app-f58b2376.css 87.670 karakter; total 147.526 karakter. File ter-download sebagai gzip (perlu gunzip).
- Font: "DIN Next for Stackline Group", sans-serif (terukur di CSS); woff2 di HTML mentah: 3bbe299f41d8289a47d91773fee0cb6a.woff2, 68d22534874c554b0c9ebabea379fc60.woff2, 9a7b142e254cc4aaae3dab3017c7ee53.woff2, f2331bbfd902cdf8971c4d3184a44283.woff2. KaTeX fonts juga ada di CSS.
- Durasi & easing terukur: transition-duration .4s (2×); animation shorthand: beberapa .4s ease-in-out, _2tb0b 1s 1s infinite, lIsSW 1.5s; transition: border-color .3s, transform .4s cubic-bezier(.22,1,.36,1); filter .2s; opacity .25s; transform .5s ease-in-out; transform .7s ease-in-out; button transition var --web-ui_button-transition-lip. Easing tersering: ease-in-out (14×), ease-out (8×), ease-in (8×); cubic-bezier(.35,1.8,.35,.83) 1×, cubic-bezier(.22,1,.36,1) 1×. Keyframes: 67 nama (hash, mis. lIsSW, _2tb0b, DVsat, EHFnz).
- Warna: hanya #00b086 (1×) di CSS; warna lain tidak ada di CSS terambil (kemungkinan di JS bundle).
- Layout: breakpoint min-width 768px (29×), 1080px (26×), 700px (11×), hover:hover (10×); max-width 1065px, 980px, 699px, 530px; min-width 1440px (1×); container calc(32px + 1036px) — lebar konten ~1036px; position:fixed 7×, position:sticky 0×; radius tersering 12px (13×), 16px (11×); font-size tersering 15px (16×), 14px, 13px, 17px, 25px (7×), 32px (3×), 36px (3×), 48px (3×), 64px (2×).
- Marquee: 0 di kedua file CSS. Skeleton: 0 di kedua file CSS.
- Container/grid class: tidak ada di HTML mentah (JS-rendered).
- BELUM TERAMATI: durasi/easing perubahan header; ukuran H1 HP/desktop; apakah strip bahasa auto-advance; autoplay/muted/loop video Careers.

## GENERATION PROMPT
Replicate the Stackline Group homepage and its five sub-pages exactly as observed in the inspection report and terminal measurements above — same copy, same structure, same labelled panels instead of images and video — with no invented text, no H1 where none was observed live, and no prices anywhere.
