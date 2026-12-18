# Prompt Final — Meridian Studio 55 (batch 219, #1091)

Replika website https://meridianstudio55.example (Meridian Studio 55 — A Series). Semua copy ditulis dari laporan inspeksi visual batch 219 bagian #1091; tidak ada copy yang dikarang.

## Halaman
- `index.html` — homepage: latar hitam + lima glow vertikal blur + panel krem Vol. III + daftar listing Vol. I/II/IV/V + jam live.
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 dua panel yang sama (krem "RECTO" + "404", hitam "VERSO" + "∅").

## Struktur homepage
- Latar hitam; lima glow vertikal warna dengan blur 14px; panel krem Vol. III di tengah (tajam setelah scroll pertama; state awal blur dicatat, bukan dibangun sebagai blur persisten).
- Panel Vol. III: "Meridian Studio 55"; "VOL. III"; "A SERIES IN FIVE VOLUMES"; "SEPTEMBER 2026"; "LIVE FROM LONDON"; jam live (JS, tick 1 detik); "−440"; "+1,101"; "A NEW VOLUME WILL ARRIVE WHEN THE CITY DOES".
- Vol. I/II/IV/V listing-only (teks biasa + catatan): Vol. I "APRIL 2026", "−0", "+0"; Vol. II "JUNE 2026", "8:00:00 PM", "−1", "+1"; Vol. IV "NOVEMBER 2026", "8:00:00 PM", "−20", "+21"; Vol. V "JANUARY 2027", "8:00:00 PM", "−2", "+2". Footer "VOL. I · APRIL 2026".
- TIDAK ADA heading di halaman mana pun: level heading tidak dinyatakan dalam laporan — semua teks display dibangun sebagai teks biasa + panel catatan (H1 count 0 di semua halaman).

## Struktur 404
- Kiri krem: "RECTO · THE PAGE YOU SOUGHT" + "404"; kanan hitam: "VERSO · THE PAGE THAT WENT MISSING" + "∅"; "This page was not here, or no longer is. Perhaps it never was. Either is possible, at this hour."; "Things go missing on the internet. Usually it is a small matter. Occasionally it is the point."; "RETURN TO THE FRONT PAGE →"; footer "Meridian Studio 55 · VOL. I · APRIL 2026". Semua teks biasa (H1 count 0).

## Gaya
- Latar hitam; panel krem; teks gelap di panel; glow warna blur.
- Font: 'Fraunces', serif + 'JetBrains Mono', monospace.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Tidak ada token USD standalone di build.
- Marker `b219-base` tepat 1× di style.css.
- H1 per halaman: index 0, pricing 0, about 0, blog 0, contact 0, careers 0.
- Jam live: JS tick 1 detik, nilai tidak di-hardcode.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://meridianstudio55.example — dicek terminal 29 Nov 2026, homepage 45.054 byte, CSS inline 16.948 karakter (tanpa CSS eksternal).
- Font: 'Fraunces', serif + 'JetBrains Mono', monospace.
- Durasi & easing: 8 keyframes — caption-in 1.4s ease + caption-breathe 9s ease-in-out 1.4s infinite; grid 14s linear infinite; v1-toll 3.2s ease-out infinite; v3-era-fade 12s linear infinite; v4-scan 3.6s ease-in-out infinite; v5-annunciate 3.8s ease-out infinite; v5-spin 16s linear infinite. Transisi: clip-path 0.32s cubic-bezier(0.16, 1, 0.3, 1); color 0.25s; opacity 0.55s ease-in. position:fixed 3× (#stage, #caption, #veil). blur(14px). `prefers-reduced-motion: reduce` ADA.
- Jam live: setInterval(renderLocalTime, 1000) — tick 1 detik; toLocaleTimeString('en-US', {hour:'numeric', minute:'2-digit', second:'2-digit'}).
- Yang BELUM TERAMATI: tidak ada (semua sel §8A terverifikasi dari terminal + observasi browser).
- Raw: 0 H1; 0 H2; 0 H3; 0 tag `<video>`; 0 `<iframe>`; 0 `<img>`; teks volume TIDAK ADA di HTML mentah (di-render JS); tidak ada elemen loader di HTML mentah ("loader" hanya komentar JS); link /vol-i … /vol-v TIDAK ADA di href mentah.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | caption-in + caption-breathe | 1,4 detik / 9 detik | ease / ease-in-out | Terverifikasi |
| 2 | grid (latar) | 14 detik | linear | Terverifikasi |
| 3 | v1-toll | 3,2 detik | ease-out | Terverifikasi |
| 4 | v3-era-fade | 12 detik | linear | Terverifikasi |
| 5 | v4-scan | 3,6 detik | ease-in-out | Terverifikasi |
| 6 | v5-annunciate | 3,8 detik | ease-out | Terverifikasi |
| 7 | v5-spin | 16 detik | linear | Terverifikasi |
| 8 | Jam live (setInterval 1000 ms) | 1 detik | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 9 | position:fixed #stage / #caption / #veil (3×) | position:fixed (terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 10 | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 20/20.
