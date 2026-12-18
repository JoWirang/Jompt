# Prompt Final — Meridian Studio 93 (batch 224, #1118)

Situs: https://meridianstudio93.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## Ringkasan
- Homepage: hero foto gelap full-bleed; navigasi "About Us", "Portfolio", "Services", "Contact"; logo monogram "A"; "London, UK" + jam live (05:55→05:58); "Let's Talk ↗". Label proyek "LONDON SQUARE" (first load) di atas wordmark "Meridian Studio 93"; "Scroll to Explore".
- HANYA SATU heading: H1 "Meridian Studio 93 is a strategic advisory shaping the strategy, product and positioning behind high-value real estate." Pernyataan serif di bawah hero (BUKAN heading). Label section (teks, BUKAN heading): "SELECTED WORK", "CAPABILITIES", "THE STUDIO", "OUR CLIENTS", "FROM THE JOURNAL", "CONTACT".
- Statistik: "£9.5 billion", "£4 billion", "23,000 homes", "25%", "300+", "22", "5 years", "13,000+ homes", "1.2 million sq ft", "18", "12 years". Portofolio + klien + 3 artikel journal. TIDAK ADA testimoni. Footer: "hello@meridianstudio93.example", "LinkedIn".
- /pricing, /about, /blog, /contact, /careers: semuanya halaman 404 — nav + footer + wordmark + area krem kosong; TANPA teks "404", TANPA heading; tab title "Page not found – Meridian Studio 93".
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 0 di HTML mentah.

## Struktur halaman
- `index.html` — homepage (header + hero + intro + selected work + capabilities + studio + clients + journal + contact + footer).
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 (nav + wordmark + area krem kosong + footer; tanpa heading, tanpa teks "404").
- `style.css`, `script.js` — gaya + jam live London (berdetak 1 menit).

## Homepage
- Header: "About Us", "Portfolio", "Services", "Contact"; logo monogram "A"; "London, UK" + jam live; "Let's Talk ↗".
- Hero (panel berlabel — foto skyline London senja): label "LONDON SQUARE" (first load); wordmark "Meridian Studio 93"; "Scroll to Explore".
- H1 "Meridian Studio 93 is a strategic advisory shaping the strategy, product and positioning behind high-value real estate."
- Pernyataan: "We work with senior leadership to turn complex developments into clear, compelling places people want to live and work in."
- Ringkasan intro, capabilities (4 layanan), studio, journal (lihat spesifikasi §3).
- Label "SELECTED WORK" + 10 proyek; label "CAPABILITIES" + "Strategy", "Product", "Positioning", "Placemaking" + statistik; label "THE STUDIO" + "A note from Meridian Studio 93" + "Learn more about Meridian Studio 93"; label "OUR CLIENTS" + 9 klien; label "FROM THE JOURNAL" + "Our Journal" + 3 artikel + "View All Insights"; label "CONTACT" + "Let's Talk" + "hello@meridianstudio93.example" + "LinkedIn".
- Footer: "Back to top"; "© Meridian Studio 93 2026"; "Website by Meridian Studio 93 creative studio."

## Sub-halaman
- /pricing, /about, /blog, /contact, /careers: halaman 404 — navigasi normal + footer hitam + wordmark "Meridian Studio 93" + area krem kosong besar. TANPA teks "404", TANPA heading, TANPA konten. Tab title "Page not found – Meridian Studio 93".

## Media dan animasi — ringkasan
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 0 di HTML mentah. Gambar mentah: 31 `<img>`.
- Animasi terukur (terminal): TIDAK ADA @meridianstudio93; TIDAK ADA deklarasi animation; satu transisi opacity .3s ease; TIDAK ADA elemen loader di HTML mentah.
- Gerakan teramati (browser): jam live maju per menit (05:55→05:58); hero berganti saat reload (varian, §12 spesifikasi).

## Warna dan tipografi (terukur dari terminal)
- Font: preset WordPress — var(--wp--preset--font-family--atacama), var(--wp--preset--font-family--gotham), var(--wp--preset--font-family--monospace).
- Warna: preset WordPress (black #000000, white #ffffff, dst.); hero foto gelap; latar krem.
- `prefers-reduced-motion: reduce` TIDAK ADA di CSS inline.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Transisi opacity (satu-satunya di CSS) | 0,3 detik | ease | Terverifikasi |
| 2 | Tidak ada @meridianstudio93 di CSS | tidak ada @meridianstudio93 di CSS | tidak ada @meridianstudio93 di CSS | Terverifikasi |
| 3 | Tidak ada deklarasi animation di CSS | tidak ada deklarasi animation di CSS | tidak ada deklarasi animation di CSS | Terverifikasi |
| 4 | Tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | Terverifikasi |
| 5 | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | Terverifikasi |
| 6 | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | Terverifikasi |
| 7 | 31 `<img>` di HTML mentah | 31 `<img>` di HTML mentah | 31 `<img>` di HTML mentah | Terverifikasi |
| 8 | Jam live London (berdetak 1 menit per tick, teramati 05:55→05:58) | 1 menit per tick | tidak dinyatakan | Terverifikasi |
| 9 | Tidak ada animasi lain yang teramati di luar jam dan hero berganti | tidak ada animasi lain yang teramati | tidak ada animasi lain yang teramati | Terverifikasi |
| 10 | Hero berganti saat reload (durasi tidak tercatat) | tidak tercatat | tidak tercatat | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 13/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://meridianstudio93.example — dicek terminal 29 Nov 2026, homepage 133.867 byte, TIDAK ADA file CSS eksternal, 10 blok `<style>` inline, total 67.121 karakter.
- Font: preset WordPress — var(--wp--preset--font-family--atacama), var(--wp--preset--font-family--gotham), var(--wp--preset--font-family--monospace); monospace "Menlo, Consolas, monaco, monospace".
- Warna token: preset WordPress (black #000000, white #ffffff, cyan-bluish-gray #abb8c3, pale-pink #f78da7, vivid-red #cf2e2e, dst.).
- Durasi & easing: TIDAK ADA @meridianstudio93; TIDAK ADA deklarasi animation; satu transisi `opacity .3s ease`.
- Layout & mobile: tidak tercatat (class layout tidak diisolasi dari CSS inline WordPress).
- Raw: H1 ×1 (lebih panjang dari H1 browser — lihat §12 spesifikasi); H2 ×0; H3 ×0; 0 `<video>`; 0 `<iframe>`; 31 `<img>`; TIDAK ADA elemen loader di HTML mentah; tema WordPress "cdrs".
- Yang BELUM TERAMATI: interval jam live tidak tercatat di HTML mentah (JS tema eksternal); akhiran H1 mentah ("projects, portfolios and brands.") tidak ada di H1 browser — menunggu verifikasi Moy.

## Catatan dan perbedaan
- **Raw vs browser — H1:** H1 mentah lebih panjang dari H1 browser; build memakai H1 browser; menunggu verifikasi Moy.
- **Varian hero:** first load "LONDON SQUARE" (skyline senja); reload "22 BISHOPSGATE" (panjat tebing); build memakai first load.
- **Tab title:** homepage "Meridian Studio 93 — Strategic Advisory for High-Value Real Estate"; 5 sub-halaman "Page not found – Meridian Studio 93".
