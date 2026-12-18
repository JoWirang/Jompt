# Spesifikasi — Rogers-O'Brien (batch 238, #1190)

Situs: https://beaconlabspress.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## §1 Ringkasan
- Homepage: https://beaconlabspress.example — tanpa redirect — judul "Rogers-O'Brien Construction | Texas General Contractor".
- TIDAK ADA banner cookie, modal, pop-up, dinding sign-in, atau pemeriksaan bot pada halaman mana pun. Spanduk perekrutan tetap di atas semua halaman: "WE ARE HIRING ACROSS TEXAS. SEE OPEN ROLES →". Header (spanduk merah + navigasi + logo RO) tetap terlihat di bagian atas selama pengguliran beranda (sticky); .site-header position:fixed di CSS. Tombol "Contact Us" tetap di kanan-bawah saat scrolling. Pengguliran lancar, footer tercapai; Home bekerja; reload bekerja.
- H1 "TOGETHER, WE BUILD A BETTER TEXAS" — SEEN.
- H2 "BUILT ON INTEGRITY, BACKED BY RESULTS." SEEN; H2 "OUR VALUES" SEEN; H2 "STRONGER TOGETHER", "OWN THE OUTCOME", "FIND A BETTER WAY", "PROTECT LIFE AND WELL-BEING" SEEN. H3 "COSM", "Texas State University – Esperanza Hall", "The University of Texas at Austin – Robert A. Welch Hall", "Southwestern University – Indoor Tennis Facility" SEEN. "WHO WE SERVE" listing-only (BUKAN heading). H3 "Academic", "Adv. Manufacturing & Tech", "Commercial & Community", "Healthcare", "Living", "Mission Critical" SEEN. H3 berita "PROJECT SPOTLIGHT: THE LONG CENTER, AUSTIN", "PROJECT SPOTLIGHT: TEXAS WOMAN'S UNIVERSITY, DENTON", "PROJECT SPOTLIGHT: CITY OF KYLE, KYLE" SEEN. H2 footer "TOGETHER, WE BUILD A BETTER TEXAS." SEEN; H3 footer "DALLAS", "AUSTIN", "HOUSTON", "SAN ANTONIO", "WACO" SEEN.
- TANPA harga; TIDAK ADA testimoni. Footer TANPA alamat jalan/tel/email — hanya nama kota, "Copyright 2026 ® Beacon Labs Press‑O'Brien Construction. All Rights Reserved", "Privacy Policy", "Accessibility Statement", "Website by Hart Studio".
- 1 iframe ("Header Video | 1"), 0 video terdaftar; video hero TIDAK terlihat memutar — area hero abu-abu muda/kosong; bilah progres hero "ABOUT RO"/"OUR LEGACY"/"OUR WORK" statis di setiap tangkapan; banyak gambar kosong/putih, dilaporkan pending.
- /pricing /blog 404 H1 "WHOOPS! IT'S A 404!" SEEN + "BACK TO HOMEPAGE" + "CONTACT US". /about → /about/ TANPA H1, H2 "ABOUT ROGERS-O’BRIEN CONSTRUCTION" SEEN. /contact → /contact-us/ TANPA H1, H2 "LET'S BUILD SOMETHING GREAT TOGETHER." SEEN. /careers → /careers/ TANPA H1, H2 "AT RO, PEOPLE COME FIRST" SEEN.

## §2 Struktur halaman
- `index.html` — homepage (spanduk perekrutan + header tetap + tombol "Contact Us" tetap + hero + H1 + nilai + proyek + "WHO WE SERVE" + berita + panel video + footer).
- `pricing.html` — 404 (H1 "WHOOPS! IT'S A 404!" + "BACK TO HOMEPAGE" + "CONTACT US").
- `about.html` — TANPA H1; "ABOUT RO" listing-only + H2 "ABOUT ROGERS-O’BRIEN CONSTRUCTION" + statistik.
- `blog.html` — 404 (H1 "WHOOPS! IT'S A 404!" + "BACK TO HOMEPAGE" + "CONTACT US").
- `contact.html` — TANPA H1; "CONTACT US" listing-only + H2 "LET'S BUILD SOMETHING GREAT TOGETHER." + 5 alamat kantor + 2 tautan.
- `careers.html` — TANPA H1; "WORK WITH US" + "Building People And Texas" listing-only + H2 "AT RO, PEOPLE COME FIRST" + tautan + statistik.
- `style.css` — gaya (merah #a41d39, putih #ffffff, gelap #161819; token terukur dari terminal).
- `script.js` — catatan + tombol "Contact Us" tetap.

## §3 Homepage
- Bagian atas: spanduk merah perekrutan, navigasi "ABOUT", "OUR WORK", "THE RO RIDE", logo "RO" di tengah, "CAREERS", "LATEST", "CONTACT", ikon pencarian, lalu area hero besar berlatar abu-abu muda yang kosong (video hero tidak tampak memutar/terlihat), dengan teks besar di atasnya dan tombol "OUR WORK" serta "THE RO RIDE", serta bilah progres "ABOUT RO", "OUR LEGACY", "OUR WORK".
- H1 "TOGETHER, WE BUILD A BETTER TEXAS" — SEEN.
- Ringkasan: beranda memperkenalkan Rogers-O'Brien sebagai kontraktor umum Texas sejak 1969, yang membangun di seluruh Texas dengan penekanan pada integritas, keselamatan, dan hasil; bagian nilai menekankan kerja sama, kepemilikan hasil, dan cara kerja yang lebih baik.
- H2 "BUILT ON INTEGRITY, BACKED BY RESULTS." SEEN. H2 "OUR VALUES" SEEN. H2 "STRONGER TOGETHER", "OWN THE OUTCOME", "FIND A BETTER WAY", "PROTECT LIFE AND WELL-BEING" SEEN.
- Proyek H3 SEEN: "COSM", "Texas State University – Esperanza Hall", "The University of Texas at Austin – Robert A. Welch Hall", "Southwestern University – Indoor Tennis Facility".
- "WHO WE SERVE" listing-only (bukan heading). Kategori H3 SEEN: "Academic", "Adv. Manufacturing & Tech", "Commercial & Community", "Healthcare", "Living", "Mission Critical".
- Berita H3 SEEN: "PROJECT SPOTLIGHT: THE LONG CENTER, AUSTIN", "PROJECT SPOTLIGHT: TEXAS WOMAN'S UNIVERSITY, DENTON", "PROJECT SPOTLIGHT: CITY OF KYLE, KYLE".
- Footer H2 "TOGETHER, WE BUILD A BETTER TEXAS." SEEN; H3 "DALLAS", "AUSTIN", "HOUSTON", "SAN ANTONIO", "WACO" SEEN; "Copyright 2026 ® Beacon Labs Press‑O'Brien Construction. All Rights Reserved", "Privacy Policy", "Accessibility Statement", "Website by Hart Studio".

## §4 Sub-halaman
- /pricing: H1 "WHOOPS! IT'S A 404!" — SEEN. Ringkasan copy atas: halaman menyatakan halaman yang dicari tidak ditemukan dan menawarkan kembali ke beranda atau menghubungi perusahaan. Fakta kunci: tombol/tautan "BACK TO HOMEPAGE" dan "CONTACT US"; tidak ada informasi harga. Judul "404 - Page not found | Beacon Labs Press‑O'Brien Construction". Dicoba ulang satu kali, hasil sama.
- /about: TIDAK ADA H1. Teks atas "ABOUT RO" listing-only, H2 "ABOUT ROGERS-O’BRIEN CONSTRUCTION" SEEN. Ringkasan copy atas: perusahaan didirikan tahun 1969, kontraktor umum Texas, membangun di seluruh negara bagian dengan fokus pada keselamatan, integritas, dan hubungan jangka panjang. Fakta kunci: statistik "850+ EMPLOYEES", "87% REPEAT CLIENTS", "38 YRS LONGEST TENURED EMPLOYEE", "57 YEARS IN BUSINESS", "#74 ENR TOP 400". Judul "About Rogers-O'Brien | Texas General Contractor". Redirect ke /about/.
- /blog: H1 "WHOOPS! IT'S A 404!" — SEEN. Ringkasan copy atas sama seperti /pricing. Fakta kunci: "BACK TO HOMEPAGE" dan "CONTACT US"; tidak ada daftar artikel blog yang terlihat di bagian atas. Judul "404 - Page not found | Beacon Labs Press‑O'Brien Construction". Dicoba ulang satu kali, hasil sama.
- /contact: TIDAK ADA H1. Teks atas "CONTACT US" listing-only, H2 "LET'S BUILD SOMETHING GREAT TOGETHER." SEEN. Ringkasan copy atas: ajakan menghubungi untuk proyek berikutnya, dengan tautan ke kantor-kantor regional dan tombol ke portal prakualifikasi mitra dagang. Fakta kunci: alamat kantor "1901 Regal Row, Suite 100, Dallas, TX 75247", "1000 E. 8th Street, Austin, TX 78702", "2200 Post Oak Blvd, Suite 1750, Houston, TX 77056", "800 E. Sonterra Blvd, Suite 230, San Antonio, TX 78258", "500 S 2nd St, Waco, TX 76706"; tautan "TRADE PARTNER PREQUALIFICATION PORTAL" dan "VIEW CURRENT OPENINGS". Judul "Contact Us | Rogers-O'Brien Construction". Redirect dari /contact ke /contact-us/.
- /careers: TIDAK ADA H1. Teks atas "WORK WITH US" dan "Building People And Texas" listing-only, H2 "AT RO, PEOPLE COME FIRST" SEEN. Ringkasan copy atas: perusahaan membangun karier sekaligus membangun Texas, dengan penekanan pada orang, tujuan, dan peluang berkembang. Fakta kunci: tautan "INTERNSHIPS", "BENEFITS", "OPEN POSITIONS"; statistik "22 K+ Poncho Shirts Ordered", "34 Annual Team BBQs", "23 K High-fives Per Project", "38 yrs Longest Tenured Employee"; area gambar hero putih/kosong. Judul "Careers | Rogers-O'Brien Construction". Redirect ke /careers/.

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 di HTML mentah. Iframe: 1 di listing ("Header Video | 1"); 2 di HTML mentah (lihat §12). Gambar: 67 `<img>` di HTML mentah.
- Animasi teramati browser: tidak ada gerakan video, carousel, atau animasi yang teramati dalam tangkapan layar diam selama observasi; bilah progres hero ("ABOUT RO" / "OUR LEGACY" / "OUR WORK") tampak statis dalam setiap tangkapan. Pengguliran itu sendiri lancar.
- Kegagalan: banyak gambar tampak kosong/putih dan dilaporkan "pending" saat pengambilan sampel — area hitam besar di bawah hero, gambar proyek "COSM" dan proyek lain, keenam gambar kategori "WHO WE SERVE", serta gambar berita (dua dari tiga gambar berita masih kosong, satu terdekode).
- Varian setelah reload: sama seperti sebelum reload — H1, sub-copy, tombol, dan bilah progres yang sama; area hero tetap berlatar abu-abu muda/kosong.

## §6 Warna dan tipografi (terukur dari terminal)
- Warna token: #A41D39 (19×, merah), #ffffff (15×), #161819 (4×, gelap), #900424, #f3f3f3.
- Font: "Durno", "Open Sans", "Trump".

## §7 Animasi — ringkasan
- Keyframes di CSS: hanya btnBorder (animasi garis tombol hover, 1s ease infinite, .btn:hover::after).
- Transisi terukur: .1s–.55s; easing tersering ease (17×), ease-out (5×), cubic-bezier(.77, 0, .18, 1) (1×); header transition all 0.1s ease-out.
- prefers-reduced-motion: ADA (1 aturan).
- .site-header position:fixed, top:0, left:0, right:0, z-index 30, min-height 134px, transition all 0.1s ease-out, transform translateY(-55px) — header tetap, terverifikasi di CSS.
- Tombol "Contact Us" tetap di kanan-bawah: TIDAK ADA aturan position untuk tombol ini di CSS situs — hanya teramati di browser.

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

## §9 Media
- Video: 0 di listing; 0 di HTML mentah. Iframe: 1 di listing ("Header Video | 1"); 2 di HTML mentah (Vimeo header video autoplay=1&background=1 + iframe lightbox src kosong). Gambar: 67 `<img>` di HTML mentah; banyak dilaporkan pending (area hitam besar di bawah hero, gambar proyek, keenam gambar "WHO WE SERVE", 2 dari 3 gambar berita masih kosong).
- Video hero tidak terlihat memutar dalam tangkapan layar diam; pengamatan terbatas pada tangkapan visual statis, sehingga durasi atau gerakan tidak dapat diukur.

## §10 Testimoni
- Tidak ada bagian testimonial dan tidak ada nama testimonial yang terlihat di beranda; tidak ada nama yang dapat dilaporkan.

## §11 Harga
- Homepage: tidak ada produk dengan harga; tidak ada harga yang ditampilkan di mana pun di beranda.
- /pricing dan /blog: halaman 404 — tidak ada informasi harga. /about, /contact, /careers: tidak ada harga.

## §12 Catatan dan perbedaan
- **Terminal OK:** homepage 282.291 byte; CSS 7 file (style.css 618 byte + 6 @beaconlabspress), total 456.557 karakter. H1 mentah ×1 ("Together, we build a better Texas"); video mentah 0; iframe mentah 2; img mentah 67.
- **Raw vs browser — iframe:** listing 1 iframe ("Header Video | 1"); HTML mentah 2 iframe: (1) player.vimeo.com/video/1208830700 (autoplay=1&background=1, title "Header Video | 1"), (2) iframe lightbox dengan src kosong (data-lightbox-video). Build memakai 1 panel video berlabel mengikuti listing.
- **Raw vs browser — H1:** H1 mentah "Together, we build a better Texas" (huruf kecil, CSS text-transform uppercase) cocok dengan H1 listing "TOGETHER, WE BUILD A BETTER TEXAS".
- **Judul tab:** homepage "Rogers-O'Brien Construction | Texas General Contractor"; /pricing /blog "404 - Page not found | Beacon Labs Press‑O'Brien Construction"; /about "About Rogers-O'Brien | Texas General Contractor"; /contact "Contact Us | Rogers-O'Brien Construction"; /careers "Careers | Rogers-O'Brien Construction".
- **Redirect:** homepage tanpa redirect; /about redirect ke /about/; /contact redirect ke /contact-us/; /careers redirect ke /careers/; /pricing /blog tanpa redirect.
- **§8A counts:** V=6, B=4, X=0. Filled: 12/20.
