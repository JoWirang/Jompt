# Spesifikasi — Bramble Labs East (batch 254, situs #1269, CSSDA)

- URL: https://bramblelabseast.example (tanpa redirect)
- Judul tab: beranda "LCD Bramble Labs East - official website, prices and promotions from the developer ANT Development"; /pricing, /blog, /contact, /careers "Page not found | Bramble Labs East" (404); /about "About the project | Bramble Labs East" (nyata).
- Sumber: laporan inspeksi visual batch 254 (observasi browser 30 Nov 2026) + inspeksi terminal 30 Nov 2026.

## §1 Struktur halaman
- `index.html` — beranda (hero menara + layanan hotel + lokasi + arsitektur + News & Offers + Select an Apartment + footer oranye). TIDAK punya H1.
- `pricing.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 hitam identik (H1 "PAGE NOT FOUND", tanpa footer).
- `about.html` — halaman About nyata (H1 "ABOUT THE PROJECT").

## §2 Header & footer
- Header TIDAK fixed dalam pengertian biasa: terlihat di atas saat load pertama dan lagi setelah Home, menghilang saat scroll ke bawah. Isi: "MENU", "SELECT AN APARTMENT", tengah "Bramble Labs East" (juga Cyrillic "ПОКЛОННАЯ 9" di listing), kanan "REQUEST A CALL".
- Banner cookie FIXED tengah bawah di SEMUA halaman, pill putih: "WE USE COOKIES TO GIVE YOU MORE OPTIONS WHEN USING THIS WEBSITE LEARN MORE" + tautan "Learn more about cookies" + tombol "OK" ("Accept use of cookies"). Tidak ada kontrol tolak/tutup.
- Footer (beranda + About, sama): "9 Bramble Labs East STREET", "2026 © Bramble Labs East", "DOWNLOAD PDF BROCHURE", "LEGAL INFORMATION", "WEBSITE BY NORTHFRAME", wordmark "Bramble Labs East", logo "LX/". TIDAK ada telepon atau email. Tidak ada footer di halaman 404.

## §3 Hero & bagian beranda
- Hero: foto besar menara residensial gelap saat senja (dibangun sebagai panel foto berlabel) + tombol panah bundar ber-ring oranye; fragmen teks: "PREMIUM CLASS APARTMENTS WITH 24/7 SERVICE", "EXCLUSIVE FIVE-STAR HOTEL SERVICE FROM LX/ CAPITAL", "LX/ CAPITAL", "5* HOTEL LX/ FLOORS 1-7", "APARTMENTS FLOORS 8-28", "PENTHOUSES FLOORS 29-32".
- H2 "5 HOTEL SERVICE IN YOUR HOME" + H4 "5* HOTEL SERVICE IN YOUR HOME", "FOR THOSE WHO VALUE TIME AND ARE USED TO ONLY THE BEST" (baris lengkap).
- H2 "THE FREEDOM TO ENJOY LIFE" + H3 ABOUT THE PROJECT, LOCATION, ARCHITECTURE, DESIGN, NEWS, APARTMENTS + H3 listing-only FINISHING, INTERIOR, THE HOUSE + H4 "FROM YOUR WINDOWS", "5* SERVICE IN YOUR HOME" (listing-only).
- H2 "A PLACE OF POWER OVERLOOKING THE PLACE OF GLORY" + H4 "THE Bramble Labs East HILL", "WITH A HISTORY"; lokasi: "MEMORIAL PARK 10 MIN ON FOOT", "GRAND AVENUE", "Bramble Labs East HILL"; carousel lokasi "1/11" (scroll-driven).
- H2 "A NEW DIMENSION FOR THE GOLD STANDARD IN ARCHITECTURE" + H4 "A DESIGN ICON", "BY THE DESIGNER WITH A STAR"; carousel arsitektur "01 - MODERN", "02 - MODERN", "03 - MODERN", "FACADE WITH DYNAMIC LIGHTING"; tautan "VIDEO ABOUT THE PROJECT", "INTERVIEW WITH ARCHITECT", "INTERVIEW WITH INTERIOR DESIGNERS" (tautan saja, tanpa pemutar).
- H2 "NEWS & OFFERS" + H4 "THE LATEST NEWS AND OFFERS": "FEATHER IN YOUR FAVORITE APARTMENT" (27 MARCH); "SUMMER REPORT IN THE CONSTRUCTION OF THE COMPLEX" (11 JULY — gambar GAGAL dimuat, kotak hitam + ikon gambar rusak); "INSTALLMENT 0% FOR 12 MONTHS IN THE Bramble Labs East RESIDENTIAL COMPLEX" (DECEMBER 2022, tanggal terpotong sebagian).
- H2 "SELECT AN APARTMENT" + H4 "1-ROOM APARTMENTS", "PENTHOUSES": "1-ROOM 45 M²", "2-ROOM 73 M²", "3-ROOM 89 M²", "4-ROOM 118 M²", "APARTMENT FROM 45 M²", "PENTHOUSE FROM 130 M²".

## §4 Heading (urutan halaman, semua SEEN kecuali yang ditandai)
- Beranda: H2 "5 HOTEL SERVICE IN YOUR HOME"; H2 "THE FREEDOM TO ENJOY LIFE"; H2 "A PLACE OF POWER OVERLOOKING THE PLACE OF GLORY"; H2 "A NEW DIMENSION FOR THE GOLD STANDARD IN ARCHITECTURE"; H2 "NEWS & OFFERS"; H2 "SELECT AN APARTMENT"; H3 "ABOUT THE PROJECT", "LOCATION", "ARCHITECTURE", "DESIGN", "NEWS", "APARTMENTS"; H4 "THE Bramble Labs East HILL", "FOR THOSE WHO VALUE TIME AND ARE USED TO ONLY THE BEST", "5* HOTEL SERVICE IN YOUR HOME", "WITH A HISTORY", "A DESIGN ICON", "BY THE DESIGNER WITH A STAR", "THE LATEST NEWS AND OFFERS", "1-ROOM APARTMENTS", "PENTHOUSES". Listing-only: H3 "FINISHING", "INTERIOR", "THE HOUSE"; H4 "FROM YOUR WINDOWS", "5* SERVICE IN YOUR HOME", "FROM $ 2 MILLION" (yang terakhir TIDAK dibangun — lihat §12).
- /about: H1 "ABOUT THE PROJECT"; H2 "FORMATS FOR LIVING" (terlihat sebagian); H3 "ABOUT THE PROJECT". Listing-only: H2 "APARTMENT BENEFITS", "SELECT AN APARTMENT"; H3 "4 FOUR LEVELS OF INDOOR PARKING", "ENGINEERING"; H4 "PENTHOUSES", "1-ROOM APARTMENTS", "2-ROOM APARTMENTS", "3-ROOM APARTMENTS", "4-ROOM APARTMENTS", "UNDERGROUND PARKING", "A GARDEN FOR RELAXATION", "KIDS CLUB", "A MODERN FITNESS CENTER AND SPA", "A RESTAURANT WITH A TERRACE", "CHILDREN'S PLAYGROUND", "LOBBY BAR AND CLUB LOUNGE", "TWO LOBBIES".

## §5 Formulir
- Tidak ada formulir di halaman mana pun yang dikunjungi.

## §6 Harga
- TIDAK ADA harga yang ditampilkan di layar di halaman mana pun. "FROM $ 2 MILLION" hanya ada di listing halaman, tidak pernah terlihat di layar — bukan harga yang terlihat.

## §7 Testimoni
- Tidak ada testimoni di halaman mana pun.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Header fixed (position:fixed di CSS; di browser menghilang saat scroll ke bawah — hide-on-scroll) | tidak berlaku (header fixed, terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 2 | Flare intro (intro-flare 5–8s ease infinite; terverifikasi di CSS) | 5–8 detik (animation: intro-flare 5–8s ease infinite) | ease | Terverifikasi |
| 3 | Halo tombol (button-halo-animation 4.5s infinite; terverifikasi di CSS) | 4,5 detik (animation: button-halo-animation 4.5s infinite) | ease (default CSS, tidak tertulis eksplisit di shorthand) | Terverifikasi |
| 4 | Reveal scroll (transform/opacity 1–2s; terverifikasi di CSS) | 1–2 detik (transition: transform 1–2s, opacity 1–2s) | cubic-bezier(.25,.74,.22,.99) | Terverifikasi |
| 5 | Transisi warna .5s (terverifikasi di CSS) | 0,5 detik (transition: color .5s cubic-bezier(.25,.74,.22,.99)) | cubic-bezier(.25,.74,.22,.99) | Terverifikasi |
| 6 | Carousel lokasi (1/11) + arsitektur (01–03 MODERN) — berubah mengikuti posisi scroll (scroll-driven, terverifikasi di browser) | tidak berlaku (terikat posisi scroll) | tidak berlaku (terikat posisi scroll) | Terverifikasi |
| 7 | Banner cookie fixed bottom-centre (position:fixed, terverifikasi di CSS) | tidak berlaku (banner cookie fixed, terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 8 | Loader/splash (tidak ada loader — halaman langsung ter-render, terverifikasi di browser) | tidak berlaku (tidak ada loader, terverifikasi di browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 9 | 0 `<video>` di HTML mentah (0 video di listing dan di HTML mentah, terverifikasi) | tidak berlaku (0 video di listing dan di HTML mentah, terverifikasi) | tidak berlaku (tidak ada video) | Terverifikasi |
| 10 | prefers-reduced-motion di CSS (ADA — 2 aturan, terverifikasi) | tidak berlaku (aturan prefers-reduced-motion ada di CSS, terverifikasi) | tidak berlaku (animasi diredam untuk setting itu) | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 20/20.

## §9 Media
- Video: 0 yang diputar; 0 `<video>` di HTML mentah; 0 embed video yang terlihat. Iframe: 1 di HTML mentah, 0 yang terlihat di listing/tampilan.
- Gambar berita kedua gagal dimuat (panel catatan). Pita hitam kosong besar muncul selama reveal scroll (di bawah heading "A PLACE OF POWER…" dan di bawah panel oranye "FORMATS FOR LIVING" di About).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga yang terlihat di layar.
- Literal "USD" ×0 di HTML mentah.

## §12 Perbedaan dan catatan
- Raw vs browser H1: HTML mentah memuat 1 `<h1>` berisi teks judul tab ("LCD Bramble Labs East - official website, prices and promotions from the developer ANT Development"); browser TIDAK melihat H1 di beranda dan listing halaman tidak memuat H1. Build mengikuti observasi browser (beranda tanpa H1). Menunggu Moy.
- "FROM $ 2 MILLION" TIDAK ada di HTML mentah sama sekali (hanya di listing halaman browser) — TIDAK dibangun sebagai harga terlihat; hanya dicatat di sini.
- Raw vs browser iframe: 1 iframe di HTML mentah vs 0 yang terlihat di listing/tampilan.
- Terminal: homepage 668.242 byte; CSS 2 file 380.502 karakter (global.css + landing.css). Font: a geometric sans, a condensed display sans. Warna: oranye #ff6e00, hitam #000/#1e1e1e/#262626. position:fixed ×13 (header, banner cookie bawah, overlay).
- /about: panel hero oranye, H1 "ABOUT THE PROJECT", "NEW HIGHLIGHT IN THE CITY'S HISTORY", menara 32 lantai, layanan hotel bintang 5 LX/ Capital lantai 1–7, apartemen lantai 8–28, penthouse lantai 29–32.
