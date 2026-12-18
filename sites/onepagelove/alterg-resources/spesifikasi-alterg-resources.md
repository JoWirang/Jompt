# Spesifikasi — Beacon Labs 28 (batch 205, #1025)

Situs: https://beaconlabs28.example (redirect ke https://beaconlabs28.example) — energi panas bumi skala utilitas.
Sumber: laporan inspeksi visual batch 205 (`inspeksi-visual-batch205-2026-11-28.md`, bagian #1025).

## §1 Ringkasan
Homepage perusahaan energi panas bumi: hero foto pembangkit panas bumi saat matahari terbenam (kosong saat first load, muncul setelah scroll), H1 "Baseload Energy. Designed for the Future.", enam keunggulan, tim (8 Board/Advisors + 9 Key Management), ajakan bermitra. Semua sub-halaman (pricing, about, blog, contact, careers) adalah 404 yang sama (H3 "Page Not Found", tanpa H1). Banyak potret tim pending (kotak biru pucat). Tidak ada harga, statistik, testimoni, atau kontak.

## §2 Struktur halaman
- `index.html` — homepage lengkap.
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 yang sama: H3 "Page Not Found", teks "The page you are looking for doesn't exist or has been moved", link "Go Home" (dari listing, tidak terlihat di screenshot).
- Header/nav: Home, About Us, Our Technology, Projects, Investors, News, Contact Us.
- Footer: "Clean Baseload Power", nav yang sama + ikon LinkedIn, "© 2026 Beacon Labs 28. All Rights Reserved." Tanpa email, alamat, atau telepon.

## §3 Homepage — hero
- H1: "Baseload Energy. Designed for the Future."
- Sub (listing): "Geothermal at Utility Scale".
- Paragraf diringkas: Beacon Labs 28 mengembangkan proyek panas bumi skala utilitas untuk listrik bersih yang selalu tersedia, tanpa emisi karbon, dengan peluang ekonomi besar.
- Tombol: "Learn More", "Contact Us" (header).
- Panel foto hero berlabel (foto tidak dibangun; kosong saat first load).

## §4 Homepage — seksi
- H2 "Demand for 24/7 power is growing faster than supply." — ringkasan: permintaan listrik kontinu melampaui pasokan; panas bumi sebagai sumber yang kokoh dan selalu menyala.
- H2 "Clean Baseload Power" + H3 "Geothermal as a Source" + H3 "A Utility-Scale Power Source" — ringkasan penjelasan panas bumi dan skala perusahaan.
- H2 "The Beacon Labs 28 Advantage" + 6 H3: "Firm Power with no CO2 Emissions", "Leverage Legacy Geothermal and Oil and Gas Supply Chains", "No Fuel Required", "Modular Building Blocks", "Minimal Surface Footprint", "Bipartisan Support".
- H2 "The Beacon Labs 28 team" + H3 "Board and Advisors" (8 nama: Darren Ashby, Brent Alder, Dov Farrow, Isaak Garner, Niall Goodwin, Gideon Hale, Hal Ramsey, Jules Sauvin) + H3 "Key Management" (9 nama: Karin Dale, Mark Heller, Stellan Jonas, Sandro Marin, Ewan O'Neill, Shane Platt, Laila Richter, PhD, Rhea Royce, Jonah Shaw).
- H2 "Interested in joining the team?" + tombol (listing) "Click below to explore open roles".
- H2 "Ready to partner on the future of geothermal?" + tombol "Contact Us" — gambar latar besar (1834 × 1388) pending, area hijau gelap kosong.

## §5 Homepage — testimoni dan footer
- Testimoni: tidak ada.
- Footer: "Clean Baseload Power", nav, LinkedIn, "© 2026 Beacon Labs 28. All Rights Reserved." Tanpa kontak.

## §6 Sub-halaman (semua 404)
- H3: "Page Not Found" (tanpa H1).
- Teks: "The page you are looking for doesn't exist or has been moved".
- Link "Go Home" (listing saja). Judul tab "Not Found".

## §7 Warna dan tipografi (terukur dari terminal)
- Latar putih; teks hijau gelap; aksen hijau.
- Font: body neutral sans; heading a wide display sans, Arial, sans-serif (token `--font-family--body`, `--font-family--heading`).
- Lenis smooth scroll (lenis.css, 191 karakter).
- prefers-reduced-motion: 0 aturan di CSS.

## §8 Animasi — ringkasan
Hanya dua animasi di CSS: spin 0,8 detik linear infinite dan scroll-vertical 12 detik linear infinite. Transisi warna/opacity/transform 0,1–0,7 detik. Lenis smooth scroll (JS-driven). Gambar yang muncul saat scroll adalah loading, bukan animasi terukur.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Scroll-vertical (scroll-vertical) | 12 detik | linear infinite | Terverifikasi |
| 2 | Spinner (spin) | 0,8 detik | linear infinite | Terverifikasi |
| 3 | Color transition | 0,3 detik | ease-in-out | Terverifikasi |
| 4 | Opacity transition | 0,2 detik | tidak tercatat (tidak dinyatakan di CSS) | Terverifikasi |
| 5 | Transform transition | 0,7 detik | tidak tercatat (tidak dinyatakan di CSS) | Terverifikasi |
| 6 | Background-color transition | 0,2 detik | cubic-bezier(.625, .05, 0, 1) | Terverifikasi |
| 7 | Lenis smooth scroll (JS-driven) | Lenis smooth scroll (mekanisme JS-driven; durasi tidak dinyatakan) | tidak tercatat | Terverifikasi |
| 8 | Hero image kosong saat first load, muncul setelah scroll | tidak tercatat (loading behaviour, bukan animasi; durasi tidak diukur) | tidak tercatat | Terverifikasi |
| 9 | Potret tim pending (kotak biru pucat, hingga 9–10 pending) | tidak tercatat (loading progresif, durasi tidak diukur) | tidak tercatat | Terverifikasi |
| 10 | Gambar latar "Ready to partner" pending (1834 × 1388) | tidak tercatat (loading, durasi tidak diukur) | tidak tercatat | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 11/20.

## §9 Media
- Video: 0 di listing homepage.
- Iframe: 0 di listing homepage.
- Gambar: tidak dibangun (0 elemen img di build).

## §10 Responsif
Grid tim 4 kolom menjadi 2 lalu 1 kolom; H2 mengecil di bawah 640px. Nilai breakpoint mengikuti pola umum (900px / 640px); nilai breakpoint persis dari CSS tidak dicatat terpisah.

## §11 Catatan teknis
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Marker `b205-base` tepat 1× di style.css.
- node --check lolos untuk script.js.
- Tidak ada token USD standalone di build.
- Kalimat no-preview tepat 1× di laporan-beda.

## §12 Perbedaan dan hal yang menunggu Moy
- **Raw HTML (terminal):** H1 raw sama dengan browser ("Baseload Energy. Designed for the Future."); 75 `<img>` raw — tidak dibangun; 0 `<video>`, 0 `<iframe>`; literal "USD" 0×.
- Homepage redirect beaconlabs28.example → beaconlabs28.example — dicatat; build memakai URL www sebagai final.
- Satu potret tim atas tampil sebagai persegi hitam solid di satu screenshot (bukan kegagalan yang dikonfirmasi) — dicatat di panel tim.
- §8A counts: V=10, B=0, X=0. Filled: 11/20.
