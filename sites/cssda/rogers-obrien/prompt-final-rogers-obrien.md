# Prompt Final — Rogers-O'Brien (batch 238, #1190)

Situs: https://beaconlabspress.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## Ringkasan
- Homepage: https://beaconlabspress.example — tanpa redirect — judul "Rogers-O'Brien Construction | Texas General Contractor".
- TIDAK ADA panel pemblokir di halaman mana pun. Spanduk perekrutan tetap di atas semua halaman: "WE ARE HIRING ACROSS TEXAS. SEE OPEN ROLES →". Header (spanduk merah + nav + logo RO) tetap terlihat di atas saat scrolling (sticky; .site-header position:fixed di CSS). Tombol "Contact Us" tetap di kanan-bawah saat scrolling. Scrolling lancar, footer tercapai; Home bekerja; reload bekerja.
- H1 "TOGETHER, WE BUILD A BETTER TEXAS" SEEN. H2 "BUILT ON INTEGRITY, BACKED BY RESULTS." SEEN; H2 "OUR VALUES" SEEN; H2 "STRONGER TOGETHER", "OWN THE OUTCOME", "FIND A BETTER WAY", "PROTECT LIFE AND WELL-BEING" SEEN; H3 "COSM", "Texas State University – Esperanza Hall", "The University of Texas at Austin – Robert A. Welch Hall", "Southwestern University – Indoor Tennis Facility" SEEN; "WHO WE SERVE" listing-only (BUKAN heading); H3 "Academic", "Adv. Manufacturing & Tech", "Commercial & Community", "Healthcare", "Living", "Mission Critical" SEEN; H3 berita "PROJECT SPOTLIGHT: THE LONG CENTER, AUSTIN", "PROJECT SPOTLIGHT: TEXAS WOMAN'S UNIVERSITY, DENTON", "PROJECT SPOTLIGHT: CITY OF KYLE, KYLE" SEEN; H2 footer "TOGETHER, WE BUILD A BETTER TEXAS." SEEN; H3 footer "DALLAS", "AUSTIN", "HOUSTON", "SAN ANTONIO", "WACO" SEEN.
- TANPA harga; TIDAK ADA testimoni. Footer TANPA alamat jalan/tel/email — hanya nama kota, "Copyright 2026 ® Beacon Labs Press‑O'Brien Construction. All Rights Reserved", "Privacy Policy", "Accessibility Statement", "Website by Hart Studio".
- 1 iframe ("Header Video | 1"), 0 video; video hero TIDAK terlihat memutar — area hero abu-abu muda/kosong; bilah progres hero "ABOUT RO"/"OUR LEGACY"/"OUR WORK" statis; banyak gambar kosong/putih, dilaporkan pending.
- /pricing /blog 404 H1 "WHOOPS! IT'S A 404!" SEEN + "BACK TO HOMEPAGE" + "CONTACT US"; /about → /about/ TANPA H1, H2 "ABOUT ROGERS-O’BRIEN CONSTRUCTION" SEEN — statistik "850+ EMPLOYEES", "87% REPEAT CLIENTS", "38 YRS LONGEST TENURED EMPLOYEE", "57 YEARS IN BUSINESS", "#74 ENR TOP 400"; /contact → /contact-us/ TANPA H1, H2 "LET'S BUILD SOMETHING GREAT TOGETHER." SEEN — 5 alamat kantor; /careers → /careers/ TANPA H1, H2 "AT RO, PEOPLE COME FIRST" SEEN — statistik "22 K+ Poncho Shirts Ordered", "34 Annual Team BBQs", "23 K High-fives Per Project", "38 yrs Longest Tenured Employee".

## Struktur halaman
- `index.html` — homepage (spanduk perekrutan + header tetap + tombol "Contact Us" tetap + hero + H1 + nilai + proyek + "WHO WE SERVE" + berita + panel video + footer).
- `pricing.html` — 404 (H1 "WHOOPS! IT'S A 404!" + "BACK TO HOMEPAGE" + "CONTACT US").
- `about.html` — TANPA H1; "ABOUT RO" listing-only + H2 "ABOUT ROGERS-O’BRIEN CONSTRUCTION" + statistik.
- `blog.html` — 404 (H1 "WHOOPS! IT'S A 404!" + "BACK TO HOMEPAGE" + "CONTACT US").
- `contact.html` — TANPA H1; "CONTACT US" listing-only + H2 "LET'S BUILD SOMETHING GREAT TOGETHER." + 5 alamat kantor + 2 tautan.
- `careers.html` — TANPA H1; "WORK WITH US" + "Building People And Texas" listing-only + H2 "AT RO, PEOPLE COME FIRST" + tautan + statistik.
- `style.css` — gaya (merah #a41d39, putih #ffffff, gelap #161819).
- `script.js` — catatan + tombol "Contact Us" tetap.

## Homepage
- Spanduk merah perekrutan tetap + header putih tetap (nav + logo RO) + tombol "Contact Us" tetap kanan-bawah + hero abu-abu kosong + H1 + tombol "OUR WORK"/"THE RO RIDE" + bilah progres statis + ringkasan + H2 integritas + H2 nilai + 4 H2 nilai + 4 H3 proyek + teks "WHO WE SERVE" (bukan heading) + 6 H3 kategori + 3 H3 berita + panel video berlabel + panel catatan (video tidak memutar, gambar pending, "WHO WE SERVE" bukan heading).
- Ringkasan: kontraktor umum Texas sejak 1969; integritas, keselamatan, hasil.

## Sub-halaman
- /pricing, /blog: 404 + H1 "WHOOPS! IT'S A 404!" + "BACK TO HOMEPAGE" + "CONTACT US" + panel catatan (retry sama, tanpa harga/daftar blog).
- /about: "ABOUT RO" listing-only + H2 "ABOUT ROGERS-O’BRIEN CONSTRUCTION" + ringkasan + 5 statistik + panel catatan (tanpa H1, redirect /about/).
- /contact: "CONTACT US" listing-only + H2 "LET'S BUILD SOMETHING GREAT TOGETHER." + ringkasan + 5 alamat kantor + "TRADE PARTNER PREQUALIFICATION PORTAL" + "VIEW CURRENT OPENINGS" + panel catatan (tanpa H1, redirect /contact-us/).
- /careers: area hero putih/kosong + "WORK WITH US" + "Building People And Texas" listing-only + H2 "AT RO, PEOPLE COME FIRST" + ringkasan + "INTERNSHIPS"/"BENEFITS"/"OPEN POSITIONS" + 4 statistik + panel catatan (tanpa H1, redirect /careers/).

## Media dan animasi — ringkasan
- Video: 0 di listing; 0 mentah. Iframe: 1 di listing ("Header Video | 1"); 2 mentah. Gambar: 67 `<img>` mentah; banyak pending (area hitam di bawah hero, gambar proyek, keenam gambar "WHO WE SERVE", 2 dari 3 gambar berita masih kosong).
- Animasi teramati browser: tidak ada gerakan video, carousel, atau animasi yang teramati; bilah progres hero statis; pengguliran lancar.

## Warna dan tipografi (terukur dari terminal)
- Token: merah #a41d39, putih #ffffff, gelap #161819, #900424, #f3f3f3. Font: Durno, "Open Sans", Trump.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Header (.site-header, tetap di atas saat scroll) | position:fixed (terverifikasi di CSS: .site-header position:fixed, top:0) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 2 | Spanduk perekrutan tetap di atas semua halaman | position:fixed (bagian dari .site-header, terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 3 | Tombol "Contact Us" tetap di kanan-bawah saat scrolling | tidak tercatat (tetap terlihat — teramati browser; TIDAK ada aturan position untuk tombol ini di CSS) | tidak tercatat | Belum terverifikasi |
| 4 | Video hero (iframe Vimeo, autoplay=1&background=1) tidak terlihat memutar | tidak tercatat (video tidak terlihat memutar; bilah progres statis) | tidak tercatat | Belum terverifikasi |
| 5 | Bilah progres hero ("ABOUT RO"/"OUR LEGACY"/"OUR WORK" statis) | tidak tercatat (statis di setiap tangkapan) | tidak tercatat | Belum terverifikasi |
| 6 | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | Terverifikasi |
| 7 | Animasi garis tombol hover (btnBorder) | 1 detik (terverifikasi di CSS) | ease | Terverifikasi |
| 8 | Gambar dimuat bertahap (pending → kosong/putih) | tidak tercatat (durasi pemuatan tidak tercatat) | tidak tercatat | Belum terverifikasi |
| 9 | prefers-reduced-motion di CSS | ADA (1 aturan prefers-reduced-motion di CSS) | tidak berlaku (animasi dikurangi pada preferensi reduce) | Terverifikasi |
| 10 | Tidak ada gerakan lain teramati | tidak ada gerakan teramati (teramati browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=6, B=4, X=0. Filled: 12/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://beaconlabspress.example — dicek terminal 29 Nov 2026, homepage 282.291 byte, CSS 7 file (style.css 618 byte + 6 @beaconlabspress: framework, framework-md, framework-lg, framework-xl, base, typography, blog-toolkit), total 456.557 karakter.
- Font: "Durno", "Open Sans", "Trump".
- Warna token: #A41D39 (19×, merah), #ffffff (15×), #161819 (4×), #900424, #f3f3f3.
- Durasi & easing: hanya 1 @beaconlabspress (btnBorder — animasi garis tombol hover, 1s ease infinite, .btn:hover::after); transisi .1s–.55s; easing tersering ease (17×), ease-out (5×), cubic-bezier(.77, 0, .18, 1) (1×); header transition all 0.1s ease-out; prefers-reduced-motion ADA (1 aturan); .site-header position:fixed, top:0, left:0, right:0, z-index 30, min-height 134px, transform translateY(-55px); spanduk perekrutan "We are hiring across Texas. See Open Roles →" di dalam header (div h-20px w-full bg-red); tombol "Contact Us" tetap: TIDAK ADA aturan position di CSS.
- Layout & mobile: header min-height 134px (mobile tall 122px); framework CSS memakai breakpoint md/lg/xl terpisah.
- Yang BELUM TERAMATI: durasi/gerakan video hero tidak dapat diukur dari tangkapan statis; iframe mentah 2 vs listing 1; H1 mentah "Together, we build a better Texas" (huruf kecil, uppercase via CSS).
