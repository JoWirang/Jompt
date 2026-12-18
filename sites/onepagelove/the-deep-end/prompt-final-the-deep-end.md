# Prompt Final — Northbound 71 (batch 218, #1087)

Replika website https://northbound71.example (Northbound 71 — event page). Semua copy ditulis dari laporan inspeksi visual batch 218 bagian #1087; tidak ada copy yang dikarang.

## Halaman
- `index.html` — homepage event: panel event pinned + kolom 14 gambar.
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 polos yang sama (H1 "Page not found" saja).

## Struktur homepage
- Latar foto air biru memenuhi viewport (panel gradasi biru, tanpa gambar); panel event abu-abu tembus pandang di tengah, PINNED di atas saat scroll.
- H1 "Northbound 71" (Title Case di HTML, CSS uppercase); H2 "Giving Radiance"; "Wednesday, December 2nd 5–8 PM"; "636 N Almont Dr, West Hollywood"; "RENPHO"; tombol "RSVP"; ringkasan paragraf event (RENPHO Eyeris 3, edisi terbatas Pearl White); H2 "In Partnership With:".
- Kolom gambar kanan: 14 panel berlabel ("face 1", "Artemis II white", "hands", "neck", "space shape", "eyeris white", "sun", "back", "bubble", "scale", "circle", "water water", "sun 2", "hands 2 BW").
- "Northbound 71" listing-only di akhir halaman — teks biasa + panel catatan. TANPA footer, TANPA email/telepon.

## Gaya
- Latar biru air; panel abu-abu tembus pandang; teks putih di panel.
- Font: PP Neue York.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Tidak ada token USD standalone di build.
- Marker `b218-base` tepat 1× di style.css.
- H1 per halaman: index 1, pricing 1, about 1, blog 1, contact 1, careers 1.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://northbound71.example — dicek terminal 29 Nov 2026, homepage 39.348 byte, CSS 2 file (Svelte, total 17.829 karakter).
- Font: PP Neue York.
- Warna token: latar foto air biru; panel abu-abu tembus pandang.
- Durasi & easing: transisi opacity .5s var(--ease-quart) / .75s var(--ease-quart); transform .4s var(--ease-quart) / .75s; grid-template-rows .75s var(--ease-quart-inout); --ease-quart = cubic-bezier(.165,.84,.44,1); --ease-quart-inout = cubic-bezier(.76,0,.24,1); easing tersering ease (14×); 0 @northbound71; tanpa animation shorthand.
- Layout & mobile: .block position:fixed; inset:0; z-index:200; pointer-events:none (panel event pinned); breakpoint 768px / 992px / 1200px; `prefers-reduced-motion: reduce` TIDAK ADA.
- Yang BELUM TERAMATI: durasi fade-in saat reload; durasi gerakan kolom gambar saat scroll; durasi area putih saat scroll.
- Raw: 1 H1 ("Northbound 71" — berbeda dari browser, build mengikuti browser); 1 H2 ("In Partnership With" tanpa titik dua — build mengikuti browser); 0 H3; 2 tag `<video>` (loop muted playsinline — tidak ada di listing); 0 `<iframe>`; 17 `<img>` (listing 14); 0 literal "USD".

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Transisi opacity .5s/.75s var(--ease-quart) | 0,5–0,75 detik | cubic-bezier(.165,.84,.44,1) | Terverifikasi |
| 2 | Transisi transform .4s/.75s var(--ease-quart) | 0,4–0,75 detik | cubic-bezier(.165,.84,.44,1) | Terverifikasi |
| 3 | Transisi grid-template-rows .75s var(--ease-quart-inout) | 0,75 detik | cubic-bezier(.76,0,.24,1) | Terverifikasi |
| 4 | .block position:fixed (panel event pinned) | position:fixed (terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 5 | 2 `<video>` di HTML mentah (loop muted playsinline) | 2 `<video>` di HTML mentah | 2 `<video>` di HTML mentah | Terverifikasi |
| 6 | Tanpa @northbound71 di CSS | tidak ada @northbound71 di CSS | tidak ada @northbound71 di CSS | Terverifikasi |
| 7 | Fade-in saat reload (tanpa durasi terukur) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 8 | Kolom gambar bergerak saat scroll (tanpa durasi) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 9 | Area putih besar saat scroll (tanpa durasi) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 10 | Tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | Terverifikasi |

§8A counts: V=7, B=3, X=0. Filled: 14/20.
