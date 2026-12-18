# Spesifikasi — Vespera 16 (batch 218, #1088)

Situs: https://vespera16.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Homepage: hitam minimal — wordmark "Vespera 16" (kiri atas), tombol pill hitam "DOWNLOAD" (kanan atas); "FONT MANAGEMENT," / "REIMAGINED." (dua baris); H1 "A beautiful home for all your fonts." (SATU-SATUNYA heading); "Search. Organise. Activate."; "CREATED WITH CARE BY JOSH PUCKETT"; screenshot aplikasi (panel berlabel: daftar "All Fonts", preview "Aa" besar) yang membesar saat scroll; TANPA footer (tidak tercapai setelah 28 scroll); TANPA harga/testimoni/email.
- Semua 5 sub-halaman (/pricing, /about, /blog, /contact, /careers) 404 putih polos: H1 "404" + H2 "This page could not be found.".
- Video: 0 di listing; 1 di HTML mentah. Iframe: 0. Gambar mentah: 0 `<img>`.

## §2 Struktur halaman
- `index.html` — homepage.
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 yang sama.
- `style.css`, `script.js` — gaya + zoom scroll-driven pada panel screenshot.

## §3 Homepage
- Latar hitam, teks putih; header: wordmark "Vespera 16" + tombol pill "DOWNLOAD".
- "FONT MANAGEMENT," / "REIMAGINED." (dua baris terpisah, teks besar).
- H1 "A beautiful home for all your fonts." — satu-satunya heading di halaman.
- "Search. Organise. Activate."; "CREATED WITH CARE BY JOSH PUCKETT"; tombol pill "DOWNLOAD" kedua.
- Screenshot aplikasi (panel berlabel): jendela font manager — daftar "All Fonts" di kiri, preview "Aa" besar di kanan; screenshot membesar saat scroll sementara teks di atas tetap (scroll-driven zoom, durasi tidak tercatat); saat reload halaman kembali ke hero di atas.
- TANPA footer — tidak tercapai setelah 28 scroll, jadi tidak dibangun. TANPA harga/testimoni/email/alamat/telepon.

## §4 Sub-halaman
- Semua 5 sub-halaman 404 putih polos yang sama: H1 "404" + H2 "This page could not be found.". Tab title semua halaman: "Vespera 16, a MacOS font management app" (ditulis "MacOS" apa adanya).

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 1 di HTML mentah (pica-demo.mp4, autoplay loop muted, poster pica-poster.jpg). Iframe: 0. Gambar mentah: 0 `<img>`.
- Keyframe: 1 (keyfx-burst, 2.2s, cubic-bezier(.175,.885,.32,1.275), scale .6→1→1.05); transisi opacity .15s ease; .keyfx position:fixed; .hero-wrap position:absolute.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: tidak tercatat (var(--font-sans) / var(--font-mono) tidak terurai di CSS/HTML).
- Warna: latar hitam; teks putih; tombol pill hitam.
- Breakpoint: 640px; 641–1199px. Border-radius 8px; font-size 10px / 16px. `prefers-reduced-motion: reduce` TIDAK ADA.

## §7 Animasi — ringkasan
- Keyframes: 1 (keyfx-burst, 2.2s, cubic-bezier(.175,.885,.32,1.275), scale .6→1→1.05 di 0%).
- Transisi: opacity .15s ease.
- Zoom scroll-driven pada screenshot (durasi tidak tercatat). `.keyfx` position:fixed; `.hero-wrap` position:absolute.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Keyframe keyfx-burst (scale .6→1→1.05) | 2,2 detik | cubic-bezier(.175,.885,.32,1.275) | Terverifikasi |
| 2 | Transisi opacity .15s | 0,15 detik | ease | Terverifikasi |
| 3 | .keyfx position:fixed | position:fixed (terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 4 | Zoom scroll-driven (screenshot membesar saat scroll) | scroll-driven (durasi tidak tercatat) | tidak tercatat | Terverifikasi |
| 5 | 1 `<video>` di HTML mentah (pica-demo.mp4, autoplay loop muted) | 1 `<video>` di HTML mentah | 1 `<video>` di HTML mentah | Terverifikasi |
| 6 | .hero-wrap position:absolute | position:absolute (terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 7 | Reload kembali ke hero (scroll-restore) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 8 | Tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | Terverifikasi |
| 9 | Tidak ada H2–H6 di HTML mentah | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 10 | Font tidak tercatat (var tidak terurai) | tidak tercatat | tidak tercatat | BELUM TERAMATI |

§8A counts: V=7, B=3, X=0. Filled: 13/20.

## §9 Media
- Video: 1 di HTML mentah (pica-demo.mp4, autoplay loop muted, poster pica-poster.jpg); 0 di listing. Iframe: 0. Gambar mentah: 0 `<img>`.

## §10 Testimoni
- Tidak ada testimoni; tidak ada nama testimoni.

## §11 Harga
- Tidak ada harga; tombol "DOWNLOAD" tanpa harga.

## §12 Catatan dan perbedaan
- **Raw H1 berbeda dari browser:** H1 mentah "Better font management for MacOS" — build mengikuti browser ("A beautiful home for all your fonts."). Menunggu verifikasi Moy.
- **Raw `<video>` (1) vs listing (0):** 1 tag `<video>` (pica-demo.mp4) di HTML mentah, tidak ada di listing browser — dicatat di sini saja, tidak dibangun sebagai video (0 `<video>` di build).
- **Raw HTML (terminal):** 1 H1; 0 H2; 0 H3; 1 tag `<video>`; 0 `<iframe>`; 0 `<img>`; 0 literal "USD".
- **Tab title:** "Vespera 16, a MacOS font management app" (semua halaman).
- **§8A counts:** V=7, B=3, X=0. Filled: 13/20.
