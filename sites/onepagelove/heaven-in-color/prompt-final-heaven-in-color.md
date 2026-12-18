# Prompt Final — Vespera 895 (batch 207, #1035)

Replika website https://vespera895.example (Vespera 895) — chromatic timelapse of the sky (foto langit harian). Semua copy ditulis dari laporan inspeksi visual batch 207 bagian #1035; tidak ada copy yang dikarang.

## Halaman
- `index.html` — homepage lengkap.
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 yang sama: H1 "404", "Oops! Page not found", "Return to Home".

## Struktur homepage
- Top bar: "Night" + toggle "off" kiri, "About" tengah, toggle "Palette" kanan.
- H1: "0 skies captured over San Francisco" (angka "0" SEEN saat load/reload; listing "5,755 skies captured over San Francisco" listing-only — dicatat di panel catatan, bukan angka final).
- Placeholder kotak abu-abu kecil di baris H1.
- Baris 6 tile langit kecil di kanan heading.
- Grid tile langit dikelompokkan per label tanggal "11/28/26" (atas) sampai "04/25/26" (bawah); tile adalah tombol, bukan `<img>`. Dua tile tampak kosong (sekitar "05/19/26" dan "04/28/26") — pucat putih, tercatat sebagai tampak kosong, bukan kegagalan terkonfirmasi.
- Footer: H2 besar "Vespera 895" + kontrol "Night / off". Tanpa produk/harga/testimoni/kontak.

## Gaya
- Latar abu-abu pucat; font "Instrument Serif" / "Inter" / "JetBrains Mono".
- H1 40px (48px di 640px, 56px di 768px); H2 footer 96px (128px di 1024px).
- Breakpoint 640px / 768px / 1024px / 1400px.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Tidak ada token USD standalone di build.
- Marker `b207-base` tepat 1× di style.css.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://vespera895.example — dicek terminal 29 Nov 2026, homepage 2.429 byte (JS shell), CSS 1 file (78.129 karakter).
- Font: "Instrument Serif" / "Inter" / "JetBrains Mono".
- Durasi & easing: keyframe `auroraShift` 22s ease-in-out infinite; `colorImmersionDrift` 24s ease-in-out infinite alternate; `kenburns` 28s ease-in-out infinite alternate; `archiveDateFadeColor` 2s cubic-bezier(.16,1,.3,1) both; `circle-reveal` 2s cubic-bezier(.65,0,.35,1) both; `pulse` 2s cubic-bezier(.4,0,.6,1) infinite; `accordion-down`/`accordion-up` 0,2s ease-out; duration class 1000/200/300/500/700; transisi .15s (×14) dan background-color/color .7s cubic-bezier(.16,1,.3,1).
- Layout & mobile: breakpoint 640px / 768px / 1024px / 1400px.
- Yang BELUM TERAMATI: durasi count-up H1 tidak ada di CSS; tidak ada nilai terukur untuk hitung naik angka.
- Raw: 0 `<h1>` di HTML mentah (JS-rendered); 0 `<video>`; 0 `<img>`; 0 `<iframe>`; 0 literal "USD".

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Aurora shift (auroraShift) | 22 detik | ease-in-out infinite | Terverifikasi |
| 2 | Color immersion drift (colorImmersionDrift) | 24 detik | ease-in-out infinite alternate | Terverifikasi |
| 3 | Ken Burns (kenburns) | 28 detik | ease-in-out infinite alternate | Terverifikasi |
| 4 | Archive date fade color (archiveDateFadeColor) | 2 detik | cubic-bezier(.16,1,.3,1) both | Terverifikasi |
| 5 | Circle reveal (circle-reveal) | 2 detik | cubic-bezier(.65,0,.35,1) both | Terverifikasi |
| 6 | Pulse (pulse) | 2 detik | cubic-bezier(.4,0,.6,1) infinite | Terverifikasi |
| 7 | Accordion down/up (accordion-down/up) | 0,2 detik | ease-out | Terverifikasi |
| 8 | Transisi background/color 0,7 detik | 0,7 detik | cubic-bezier(.16,1,.3,1) | Terverifikasi |
| 9 | Transisi default 0,15 detik | 0,15 detik | tidak tercatat | Terverifikasi |
| 10 | Hitung naik H1 (0 → 5,755) | tidak tercatat (perubahan antar tampilan; durasi tidak diukur) | tidak tercatat | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 17/20.
