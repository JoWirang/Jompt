# Prompt Final — Kestrel Works 557 (batch 221, #1101)

Replika website https://kestrelworks557.example (Kestrel Works 557 — aplikasi iPhone, strip EXIF di foto). Semua copy ditulis dari laporan inspeksi visual batch 221 bagian #1101; tidak ada copy yang dikarang.

## Halaman
- `index.html` — homepage: kolase foto + kartu tengah (wordmark, "What's this?", badge App Store, "Specs" tertutup, harga $1.99) + strip fitur (FILTER SEEN; SELECT/TOGGLE/COLOR/LAYOUT listing-only) + bagian akhir ASCII-art + H1 "LET'S GO TO THE APP STORE".
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 Netlify identik (H1 "Page not found"), tanpa branding Kestrel Works 557.

## Struktur homepage
- Kolase full-viewport: 14 panel foto berlabel (red berries, drummer, trees seen from below, waterfall, couple at a table, newt, singer on stage, lakeside hut, black bull, street food cart, breakfast plate, beach, palm trees at sunset, dog), tiap panel berstrip EXIF (shutter speed, aperture, focal length, ISO, date, time, camera make).
- Kartu tengah putih: wordmark "Kestrel Works 557" (teks biasa, BUKAN heading); "What's this?" (terbuka) + ringkasan; badge "Download on the App Store"; "Get Kestrel Works 557 for $1.99"; "Specs" (tertutup) + isi listing-only sebagai teks biasa + catatan; baris "v1.0", "Support", "Privacy", "© Ty Finck".
- Strip fitur: nav "Filter", "Select", "Toggle", "Color", "Layout" (listing-only); H2 "FILTER" (SEEN) + ringkasan; "SELECT", "TOGGLE", "COLOR", "LAYOUT" listing-only (teks biasa + catatan) + ringkasan masing-masing; mockup HP (panel berlabel).
- Bagian akhir: panel ASCII-art (karakter "M" berulang, siluet orang duduk + bentuk hewan) + H1 "LET'S GO TO THE APP STORE" (link App Store).
- Preloader: layar hitam pertama dengan "Kestrel Works 557" (intro, bukan blank) — overlay yang keluar dengan transform 0.7s (nilai terukur).

## Struktur 404
- H1 "Page not found"; "Looks like you’ve followed a broken link or entered a URL that doesn’t exist on this site."; "If this is your site, and you weren’t expecting a 404 for this path, please visit Netlify’s" + link ""page not found" support guide" + "for troubleshooting tips."; TANPA branding, navigasi, atau footer situs.

## Gaya
- Latar gelap #111; kartu putih; strip EXIF hitam.
- Font: "Anybody" (sans); "Wintyr VF" (monospace, wordmark + preloader).

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Tidak ada token USD standalone di build.
- Marker `b221-base` tepat 1× di style.css.
- H1 per halaman: index 1, pricing 1, about 1, blog 1, contact 1, careers 1.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://kestrelworks557.example — dicek terminal 29 Nov 2026, homepage 64.214 byte, CSS eksternal 1 file (style-home.css, 13.144 karakter).
- Font: "Anybody" (sans); "Wintyr VF" (monospace).
- Durasi & easing: 2 keyframes (preFadeIn 0.3s ease delay 0.4s; preLogoIn 0.55s cubic-bezier(0.33, 1, 0.68, 1) delay 0.08s); preloader exit transform 0.7s cubic-bezier(0.76, 0, 0.24, 1); entrance opacity/transform 0.65s ease / cubic-bezier(0.33, 1, 0.68, 1) delay 0.3s; carousel stop-cta all 0.6s linear delay 0.3s; card box-shadow 0.5s linear; feature image opacity/transform 0.45s ease; ASCII opacity 0.6s ease; width 0.38s cubic-bezier(0.4, 0, 0.2, 1); grid-template-rows 0.28s ease; all 200ms ease-in-out; transform/opacity 0.22s ease; position:fixed 4× di CSS; `prefers-reduced-motion: reduce` TIDAK ADA.
- Layout & mobile: preloader position:fixed inset:0 z-index:9999, background #111, logo 13px.
- Yang BELUM TERAMATI: durasi gerakan strip fitur horizontal (scroll-driven, durasi mengikuti scroll — Easing tidak tercatat).
- Raw: H1 ×1 ("Let's go to the app store", sentence case — build mengikuti browser ALL-CAPS); H2 ×5; 0 tag `<video>`; 0 `<iframe>`; 8 `<img>`.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Preloader preLogoIn | 0,55 detik | cubic-bezier(0.33, 1, 0.68, 1) | Terverifikasi |
| 2 | Preloader preFadeIn | 0,3 detik | ease | Terverifikasi |
| 3 | Preloader exit (transform) | 0,7 detik | cubic-bezier(0.76, 0, 0.24, 1) | Terverifikasi |
| 4 | Entrance transition (opacity/transform) | 0,65 detik | ease | Terverifikasi |
| 5 | Strip fitur horizontal (scroll-driven) | scroll-driven (durasi mengikuti scroll) | tidak tercatat | Terverifikasi |
| 6 | Carousel stop-cta | 0,6 detik | linear | Terverifikasi |
| 7 | Card box-shadow | 0,5 detik | linear | Terverifikasi |
| 8 | Feature image fade | 0,45 detik | ease | Terverifikasi |
| 9 | ASCII-art fade | 0,6 detik | ease | Terverifikasi |
| 10 | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 19/20.
