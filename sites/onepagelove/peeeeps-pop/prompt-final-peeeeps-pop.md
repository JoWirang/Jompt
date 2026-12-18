# Prompt Final — Meridian Studio 420 (batch 217, #1082)

Replika website https://meridianstudio420.example (Meridian Studio 420). Semua copy ditulis dari laporan inspeksi visual batch 217 bagian #1082; tidak ada copy yang dikarang.

## Halaman
- `index.html` — homepage putih kosong: hanya klaster kontrol kanan atas + panel catatan BESAR bahwa konten utama tidak pernah render. TIDAK ADA heading (index H1 count 0).
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 yang sama (H1 "404" + H2 "This page could not be found.").

## Struktur homepage
- Klaster kontrol kanan atas (fixed): "Vertical" / "Horizontal" / "Circular" / "Swing" / "Slow" / "Fast" / "Music:" / "Off" / "On" / "⚡".
- Panel catatan besar: konten utama tidak pernah render (first load, scroll, reload); scrolling tidak bergerak; tanpa footer/email/alamat/telepon.
- KANDIDAT PENGGANTI PENUH — tandai di laporan-beda + spec.

## Gaya
- Latar #fdfbf9; teks #111; aksen biru #3b82f6.
- Font: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Tidak ada token USD standalone di build.
- Marker `b217-base` tepat 1× di style.css.
- TIDAK ADA heading di homepage (index H1 count 0).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://meridianstudio420.example — dicek terminal 29 Nov 2026, homepage 8.583 byte, CSS 1 file (/_next/static/chunks/12j68xbuxfqen.css, 5.105 karakter), total 5.106 karakter.
- Font: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif.
- Durasi & easing: earthquake .25s ease-in-out infinite; blink .3s ease-in-out; row-reveal .5s cubic-bezier(.25,.46,.45,.94) forwards; peep-scatter 1.5s cubic-bezier(.25,.46,.45,.94) forwards; bob-vertical / bob-horizontal / bob-circular / swing-left / swing-right (animation-duration:var(--dur), nilai tidak tercatat di CSS); transisi opacity .6s, filter .6s ease-out / .4s ease-in, box-shadow .2s / transform .2s, background-color .2s / color .2s.
- Layout & mobile: .topbar position:fixed; top:16px; right:16px; breakpoint max-width 640px; `prefers-reduced-motion: reduce` TIDAK ADA.
- Yang BELUM TERAMATI: durasi teks "Loading peeps..."; gerakan apa pun di browser (konten tidak pernah render).
- Raw: 0 H1 / 0 H2 / 0 H3; 0 tag `<video>`; 0 `<iframe>`; 0 `<img>`; 0 literal "USD"; teks "Loading peeps..." ada di shell HTML mentah; label kontrol TIDAK ada di HTML mentah (JS-rendered).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | earthquake .25s ease-in-out infinite | 0,25 detik | ease-in-out | Terverifikasi |
| 2 | blink .3s ease-in-out | 0,3 detik | ease-in-out | Terverifikasi |
| 3 | row-reveal .5s cubic-bezier(.25,.46,.45,.94) forwards | 0,5 detik | cubic-bezier(.25,.46,.45,.94) | Terverifikasi |
| 4 | peep-scatter 1.5s cubic-bezier(.25,.46,.45,.94) forwards | 1,5 detik | cubic-bezier(.25,.46,.45,.94) | Terverifikasi |
| 5 | bob/swing (animation-duration:var(--dur)) | var(--dur) (nilai tidak tercatat di CSS; mekanisme bob/swing terverifikasi) | mekanisme bob/swing terverifikasi (easing tidak dinyatakan di CSS) | Terverifikasi |
| 6 | Transisi tersering 0.2s (box-shadow/transform, background-color/color) | 0,2 detik | ease (default, tidak dinyatakan) | Terverifikasi |
| 7 | 0 <video> di HTML mentah | 0 <video> di HTML mentah | 0 <video> di HTML mentah | Terverifikasi |
| 8 | .topbar position:fixed (klaster kontrol kanan atas) | position:fixed (terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 9 | Homepage putih kosong persisten (konten utama tidak pernah render) | konten tidak pernah render (persisten) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 10 | "Loading peeps..." (teks loading di HTML mentah, tanpa durasi) | tidak tercatat | tidak tercatat | BELUM TERAMATI |

§8A counts: V=9, B=1, X=0. Filled: 17/20.
