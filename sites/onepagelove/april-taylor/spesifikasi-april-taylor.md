# Spesifikasi — Meridian Studio 93 (batch 224, #1118)

Situs: https://meridianstudio93.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Homepage: hero foto gelap full-bleed; navigasi atas kiri ke kanan: "About Us", "Portfolio", "Services", "Contact"; logo monogram lingkaran "A" di tengah; "London, UK" + jam live (teramati "05:55", lalu "05:56", "05:57", "05:58"); "Let's Talk ↗" kanan atas. Kiri bawah hero: label proyek "LONDON SQUARE" (first load) di atas wordmark sangat besar "Meridian Studio 93"; "Scroll to Explore" kanan bawah. Tidak ada kotak pencarian.
- HANYA SATU elemen heading di listing: H1 "Meridian Studio 93 is a strategic advisory shaping the strategy, product and positioning behind high-value real estate." (SEEN di listing). Pernyataan serif besar di bawah hero (BUKAN heading): "We work with senior leadership to turn complex developments into clear, compelling places people want to live and work in." Label section (teks, BUKAN heading): "SELECTED WORK", "CAPABILITIES", "THE STUDIO", "OUR CLIENTS", "FROM THE JOURNAL", "CONTACT".
- Statistik: "£9.5 billion", "£4 billion", "23,000 homes", "25%", "300+", "22", "5 years", "13,000+ homes", "1.2 million sq ft", "18", "12 years".
- Portofolio: "LONDON SQUARE", "THE OVAL VILLAGE", "ST GEORGE", "GALLIARD HOMES", "MOUNT ANVIL", "L&Q", "BARRATT LONDON", "BERKELEY GROUP", "THE CROWN ESTATE", "BALLY MORE" (ditampilkan "Ballymore" di daftar klien), "Knight Frank", "Savills", "CBRE", "JLL", "M7 Real Estate", "SEGRO", "British Land", "Landsec". Journal: "The Art of Branding High-Value Real Estate" oleh Meridian Studio 93; "Placemaking: Creating Places People Love" oleh Sarah Mitchell; "Navigating the London Property Market in 2026" oleh James Carter.
- TIDAK ADA testimoni. Footer: email "hello@meridianstudio93.example" dan "LinkedIn". Tidak ada nomor telepon dan alamat pos.
- /pricing, /about, /blog, /contact, /careers: semuanya halaman 404 — hanya navigasi + footer + wordmark + area krem kosong; TANPA teks "404", TANPA heading, TANPA konten; tab title "Page not found – Meridian Studio 93".
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 0 di HTML mentah.

## §2 Struktur halaman
- `index.html` — homepage (header + hero + intro + selected work + capabilities + studio + clients + journal + contact + footer).
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 (nav + wordmark + area krem kosong + footer; tanpa heading, tanpa teks "404").
- `style.css`, `script.js` — gaya + jam live London (berdetak 1 menit).

## §3 Homepage
- Header: "About Us", "Portfolio", "Services", "Contact"; logo monogram "A"; "London, UK" + jam live; "Let's Talk ↗".
- Hero (panel berlabel — foto skyline London senja): label proyek "LONDON SQUARE" (first load); wordmark "Meridian Studio 93"; "Scroll to Explore".
- H1 "Meridian Studio 93 is a strategic advisory shaping the strategy, product and positioning behind high-value real estate."
- Pernyataan: "We work with senior leadership to turn complex developments into clear, compelling places people want to live and work in."
- Ringkasan intro: Meridian Studio 93 adalah penasihat strategis untuk real estate bernilai tinggi, bekerja dengan pimpinan senior pada strategi, produk, dan positioning.
- Label "SELECTED WORK" + proyek: "LONDON SQUARE", "THE OVAL VILLAGE", "ST GEORGE", "GALLIARD HOMES", "MOUNT ANVIL", "L&Q", "BARRATT LONDON", "BERKELEY GROUP", "THE CROWN ESTATE", "BALLY MORE"; tautan "Selected Work", "View All Work".
- Label "CAPABILITIES" + layanan: "Strategy", "Product", "Positioning", "Placemaking"; ringkasan (empat layanan untuk membuat pengembangan lebih jelas dan menarik); statistik "£9.5 billion", "£4 billion", "23,000 homes", "25%", "300+", "22", "5 years", "13,000+ homes", "1.2 million sq ft", "18", "12 years".
- Label "THE STUDIO" + ringkasan (tim kecil berbasis di London, bekerja di seluruh UK, pengalaman residensial, mixed-use, komersial); "A note from Meridian Studio 93"; "Learn more about Meridian Studio 93".
- Label "OUR CLIENTS" + klien: "Knight Frank", "Savills", "CBRE", "JLL", "M7 Real Estate", "SEGRO", "British Land", "Landsec", "Ballymore". Tidak ada testimoni.
- Label "FROM THE JOURNAL" + "Our Journal" + artikel: "The Art of Branding High-Value Real Estate" (Meridian Studio 93); "Placemaking: Creating Places People Love" (Sarah Mitchell); "Navigating the London Property Market in 2026" (James Carter); "View All Insights".
- Label "CONTACT" + "Let's Talk" + "hello@meridianstudio93.example" + "LinkedIn".
- Footer: "Back to top"; "© Meridian Studio 93 2026"; "Website by Meridian Studio 93 creative studio."

## §4 Sub-halaman
- /pricing, /about, /blog, /contact, /careers: halaman 404 — navigasi normal + footer hitam (Navigation: "About", "Portfolio", "Services", "Let's Talk"; Connect: "LinkedIn"; Contact: "hello@meridianstudio93.example"; "© Meridian Studio 93 2026"; "Website by Meridian Studio 93 creative studio."; "Back to top") + wordmark besar "Meridian Studio 93" + area krem kosong besar di bawahnya. TANPA teks "404", TANPA heading, TANPA konten pricing/about/blog/contact/careers. Tab title "Page not found – Meridian Studio 93". Jam di beberapa tampilan 404 menunjukkan "--:--" lalu menunjukkan waktu lagi di tampilan berikutnya.

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 0 di HTML mentah. Gambar mentah: 31 `<img>`.
- Animasi terukur (terminal): TIDAK ADA @meridianstudio93 di CSS inline; TIDAK ADA deklarasi animation; SATU transisi: opacity .3s ease; TIDAK ADA elemen loader di HTML mentah.
- Gerakan teramati (browser): jam live London maju per menit (05:55 → 05:58); hero berganti saat reload (varian, §12). Tidak ada video autoplay.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: preset WordPress — var(--wp--preset--font-family--atacama), var(--wp--preset--font-family--gotham), var(--wp--preset--font-family--monospace); monospace "Menlo, Consolas, monaco, monospace". Nama font persis tidak tercatat di luar preset.
- Warna: preset WordPress (black #000000, white #ffffff, cyan-bluish-gray #abb8c3, dst.); hero foto gelap; latar krem (#f5f0e8 dipakai di build — teramati sebagai area krem di laporan).
- `prefers-reduced-motion: reduce` TIDAK ADA di CSS inline.
- Tema WordPress: "cdrs".

## §7 Animasi — ringkasan
- Keyframes: TIDAK ADA di CSS inline.
- Deklarasi animation: TIDAK ADA di CSS inline.
- Transisi: opacity .3s ease (satu-satunya).
- Loader: TIDAK ADA di HTML mentah.
- Gerakan: jam live berdetak 1 menit per tick (teramati); hero berganti saat reload (durasi tidak tercatat).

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

## §9 Media
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 0 di HTML mentah. Gambar mentah: 31 `<img>`.

## §10 Testimoni
- TIDAK ADA testimoni — tidak ada teks dan tidak ada nama. "OUR CLIENTS" hanya menampilkan nama/logo klien.

## §11 Harga
- TIDAK ADA harga — situs advisory/portofolio, bukan toko. Tidak ada section pricing di homepage.

## §12 Catatan dan perbedaan
- **Raw vs browser — H1:** H1 mentah LEBIH PANJANG: "Meridian Studio 93 is a strategic advisory shaping the strategy, product and positioning behind high-value real estate projects, portfolios and brands." vs H1 browser "...behind high-value real estate." (tanpa "projects, portfolios and brands."). Build memakai H1 sesuai browser; menunggu verifikasi Moy.
- **Varian hero (reload):** first load skyline senja London (Tower Bridge + The Shard), label "LONDON SQUARE"; setelah reload wanita memanjat dinding panjat tebing indoor, label "22 BISHOPSGATE". Kedua label ADA di HTML mentah (hero berputar, bukan halaman berbeda). Build memakai first load; varian dicatat di sini.
- **Jam live:** interval tidak tercatat di HTML mentah (JS tema eksternal); yang teramati: jam maju per menit (05:55→05:58).
- **Raw HTML (terminal):** homepage 133.867 byte; H1 ×1; H2 ×0; H3 ×0; 0 `<video>`; 0 `<iframe>`; 31 `<img>`; TIDAK ADA file CSS eksternal — 10 blok `<style>` inline (67.121 karakter); TIDAK ADA elemen loader di HTML mentah.
- **Tab title:** homepage "Meridian Studio 93 — Strategic Advisory for High-Value Real Estate"; 5 sub-halaman "Page not found – Meridian Studio 93".
- **§8A counts:** V=10, B=0, X=0. Filled: 13/20.
