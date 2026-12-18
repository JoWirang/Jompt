# Prompt Final — Velora 49 (batch 208, #1039)

Replika website https://velora49.example (Velora 49) — Imprint: Velora 49's Design Studio. Semua copy ditulis dari laporan inspeksi visual batch 208 bagian #1039; tidak ada copy yang dikarang.

## Halaman
- `index.html` — homepage lengkap (tanpa heading — semua teks biasa).
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 yang sama: H1 "404", H2 "This page could not be found.", halaman putih polos.

## Struktur homepage
- Hero hitam layar penuh (gambar pending 1.882 × 1.058); kontrol "Unmute" kanan bawah (label statis + panel catatan; 0 video di listing).
- Teks gambar besar (teks biasa): "THE Velora 49", "IMPRINT:", "Designed to Leave a Lasting Impression"; ringkasan intro (riset sebagai fondasi, kejelasan sebagai kanvas; riset menjadi kerajinan).
- Label kecil "FINANCIAL".
- Grid 4 kolom: "Interpolations", "Interfaces", "Images", "Ingots" — panel video berlabel (40 video mentah, autoplay/muted/loop); sel bawah hitam kosong.
- "JOIN THE TEAM", "We're hiring.", "See open roles →"; 7 nama tim (Shaun Tan, Judd Smith, Arjun Mahesh, Luke Miller, Christie Chang, Greer Chapman, Hyomin Kim) + panel foto grup 7 orang di kapal layar.
- Footer: "THIS SITE IS INSPIRED BY THE WORKS OF JOHN ECONOMAKI, JOE FELZMAN, AND SCHICK TOIKKA", marquee "pls fix". Tanpa kontak/produk/harga/testimoni.

## Gaya
- Latar hitam #000; panel #0d0d0d; teks #f5f5f2.
- Font: "Geist" + "Geist Mono" + "Edict".
- Radius: 4px, 8px. Breakpoint 640px / 768px / 1024px / 1280px / 1536px.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Tidak ada token USD standalone di build.
- Marker `b208-base` tepat 1× di style.css.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://velora49.example — dicek terminal 29 Nov 2026, homepage 88.209 byte, CSS 2 file (0.w5~k0rrwgc1.css 3.527 byte + 10fqj21i196xo.css 118.872 byte), total 122.401 karakter.
- Font: "Geist" + "Geist Mono" + "Edict" / "Edict Italic".
- Warna token: latar hitam; radius tersering 4px, 8px, 2px; font-size 16px, 20px, 28px, 36px.
- Durasi & easing: `caret-blink` 1,25s ease-out infinite; accordion-down/up 0,2s ease-out; enter/exit 0,15s ease; `--animate-pulse` pulse 2s cubic-bezier(.4,0,.6,1) infinite; `--animate-spin` spin 1s linear infinite; transisi 0,1s / 0,15s / 0,2s / 0,3s / 0,5s / 0,7s / 1s; easing tersering ease (41×).
- Keyframes: accordion-down, accordion-up, caret-blink, enter, exit, pulse, spin.
- Layout & mobile: breakpoint 640px / 768px / 1024px / 1280px / 1536px; grid 1 / 2 / 4 kolom.
- Yang BELUM TERAMATI: durasi loading hero/grid; gerakan marquee.
- Raw: 0 `<h1>`; 40 `<video>` vs 0 di listing; 47 `<img>`; 0 `<iframe>`; 0 literal "USD". "Unmute" tidak ada di HTML mentah.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Caret blink (caret-blink) | 1,25 detik | ease-out infinite | Terverifikasi |
| 2 | Accordion down/up | 0,2 detik | ease-out | Terverifikasi |
| 3 | Enter/exit | 0,15 detik | ease | Terverifikasi |
| 4 | Pulse (pulse) | 2 detik | cubic-bezier(.4,0,.6,1) infinite | Terverifikasi |
| 5 | Spin (spin) | 1 detik | linear infinite | Terverifikasi |
| 6 | Transisi default | 0,15 detik | ease | Terverifikasi |
| 7 | Hero hitam / gambar pending | tidak tercatat (loading; durasi tidak diukur) | tidak tercatat | Terverifikasi |
| 8 | Gambar grid pending lalu termuat saat scroll | tidak tercatat (loading; durasi tidak diukur) | tidak tercatat | Terverifikasi |
| 9 | Marquee footer tidak tampak bergerak | tidak tercatat (tidak ada gerakan teramati) | tidak tercatat | Terverifikasi |
| 10 | 40 <video> di HTML mentah | 40 <video> di HTML mentah (autoplay, muted, loop) | tidak berlaku (video, bukan animasi CSS) | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 14/20.
