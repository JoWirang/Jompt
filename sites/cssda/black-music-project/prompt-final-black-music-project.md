# Prompt Final — Signal Press 95 (batch 243, #1213)

Situs: https://signalpress95.example → https://signalpress95.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## Ringkasan
- Homepage: https://signalpress95.example redirect ke https://signalpress95.example — judul "Signal Press 95 | Explore the history of Black American music".
- Header hitam fixed di atas ("Signal Press 95", kotak "Search", tombol "Support Us", "Menu").
- H1 SEEN "EXPLORE THE HISTORY OF BLACK AMERICAN MUSIC"; eyebrow "THE Signal Press 95"; kotak pencarian "Search artists, genres, and history".
- "TRENDING ARTISTS": Muddy Waters, T-Bone Walker, Big Mama Thornton, Lesley Riddle, The Originators, Lead Belly, B.B. King. "NEWS": "Future Changes and Features Coming to the BMP", "Introducing: Exhibits".
- Exhibits (3): "BLACK WOMEN: THE OGS OF ROCK & ROLL — BIG MAMA THORNTON", "BEYONCÉ AND COUNTRY MUSIC", "PORTLAND: THE LOST CITY OF JAZZ". Artists (4): "LITTLE RICHARD", "ROBERT JOHNSON", "BLIND LEMON JEFFERSON", "PUBLIC ENEMY". Genres (4): "ROCK & ROLL", "DOO-WOP", "PSYCHEDELIC SOUL", "RHYTHM & BLUES".
- Footer (pass pertama): sosial Instagram, LinkedIn, Substack, Spotify, YouTube; email hello@signalpress95.example; "© 2023 Signal Press 95, Inc. All rights reserved."
- Video/iframe: 0 dan 0 di listing; 0 dan 0 di HTML mentah.
- /pricing, /about, /blog, /contact, /careers: semuanya halaman 404 putih polos (H1 "Page not found").

## Struktur halaman
- `index.html` — beranda (header fixed + hero + trending artists + news + exhibits + artists + genres + tim + stay in the know + footer pass pertama).
- `pricing.html` — halaman 404 putih polos (H1 "Page not found" + "The page you're looking for has either moved or doesn't exist.").
- `about.html` — halaman 404 putih polos yang sama.
- `blog.html` — halaman 404 putih polos yang sama.
- `contact.html` — halaman 404 putih polos yang sama.
- `careers.html` — halaman 404 putih polos yang sama.
- `style.css` — gaya (latar #141414; aksen #ff6d12; Neuemontreal / Neueworld Condensed).
- `script.js` — catatan + tombol "Support Us" / "Menu" tanpa perilaku.

## Homepage
- Header fixed + eyebrow "THE Signal Press 95" + H1 + kotak pencarian + "TRENDING ARTISTS" (7 nama) + "NEWS" (2 kartu) + ilustrasi hero (panel berlabel) + "EXHIBITS" (3 kartu) + "EXPLORE ARTISTS" (4 kartu) + "EXPLORE GENRES" (4 kartu) + "THE TEAM BEHIND THE SCENES" (4 potret tanpa nama + panel catatan) + "STAY IN THE KNOW" (heading + panel catatan) + footer pass pertama.
- Ringkasan: situs menampilkan diri sebagai pameran interaktif yang merayakan, mempromosikan, dan melestarikan musik Amerika kulit hitam.

## Sub-halaman
- /pricing, /about, /blog, /contact, /careers: masing-masing halaman 404 putih polos yang identik (H1 "Page not found" + teks), tanpa header, footer, atau navigasi.

## Media dan animasi — ringkasan
- Video: 0 di listing; 0 mentah. Iframe: 0 di listing; 0 mentah. Gambar: 14 `<img>` mentah.
- Animasi teramati browser: tidak ada; semua gambar statis di screenshot.
- Gambar pending/abu-abu pada pass pertama (3/4/8), ter-decode pada pass kedua.

## Warna dan tipografi (terukur dari terminal)
- Token: --background #141414; --highlight #ff6d12. Font: Neuemontreal; Neueworld Condensed.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Header fixed (.nav, height 60px) | tidak berlaku (position:fixed, terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 2 | Page loader + spin | 0,8 detik (spin .8s linear infinite, terverifikasi di CSS) | linear | Terverifikasi |
| 3 | Transisi umum (tersering di CSS) | 0,3 detik (transition all .3s, tersering di CSS) | ease (default, tidak tertulis eksplisit) | Terverifikasi |
| 4 | Transisi opacity / transform .5s | 0,5 detik (transition opacity .5s / transform .5s, terverifikasi di CSS) | ease (default, tidak tertulis eksplisit) | Terverifikasi |
| 5 | Transisi all .2s cubic-bezier | 0,2 detik (transition all .2s, terverifikasi di CSS) | cubic-bezier(.165, .84, .44, 1) | Terverifikasi |
| 6 | Bagian sticky (.sticky, top 60px) | tidak berlaku (position:sticky, terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 7 | 0 `<video>` di listing dan di HTML mentah | tidak berlaku (0 video di listing dan 0 di HTML mentah, terverifikasi) | tidak berlaku (tidak ada video) | Terverifikasi |
| 8 | 0 `<iframe>` di listing | tidak tercatat (hitungan iframe bukan elemen timing) | tidak tercatat | Belum terverifikasi |
| 9 | Gambar pending saat pemuatan pertama | tidak tercatat (gambar dimuat progresif tanpa durasi tercatat) | tidak tercatat | Belum terverifikasi |
| 10 | prefers-reduced-motion di CSS | TIDAK ADA (0 penyebutan di CSS) | tidak berlaku (animasi hanya saat motion diizinkan) | Terverifikasi |

§8A counts: V=8, B=2, X=0. Filled: 16/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://signalpress95.example — dicek terminal 29 Nov 2026, homepage 28.125 byte, CSS 1 file (Webflow shared, 157.001 karakter).
- Font: Neuemontreal; Neueworld Condensed; fallback Arial / Helvetica Neue / Verdana / sans-serif.
- Warna token: --background #141414; --highlight #ff6d12.
- Elemen utama: `.nav { z-index: 999; height: 60px; position: fixed; top: 0; left: 0; right: 0; }`; `.page-loader { position: fixed; inset: 0%; z-index: 9999; }`; `.sticky { position: sticky; top: 60px; }`; H1 mentah ×1 "EXPLORE THE HISTORY OF BLACK AMERICAN MUSIC"; video mentah 0; iframe mentah 0; img mentah 14; /pricing mentah H1 ×1 "Page not found".
- Durasi & easing: spin .8s linear infinite (satu-satunya keyframes); transisi tersering all .3s (4×); all .3s + box-shadow .2s (2×); all .2s cubic-bezier(.165, .84, .44, 1); background-color .1s + color .1s; box-shadow .2s; opacity .5s; transform .5s; width .5s.
- Layout & mobile: header 60px; breakpoint tidak dominan tercatat dari CSS situs; prefers-reduced-motion TIDAK ADA (0 penyebutan di CSS).
- Yang BELUM TERAMATI: durasi pemuatan gambar (pending lalu ter-decode, tanpa durasi); nama anggota tim tidak terverifikasi; footer HTML mentah cocok dengan varian kembalian terakhir, bukan footer pass pertama (menunggu Moy, §12).
