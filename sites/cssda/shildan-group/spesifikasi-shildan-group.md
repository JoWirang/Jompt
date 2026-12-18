# Spesifikasi — Harbor Craft Works (batch 238, #1188)

Situs: https://harborcraftworks.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## §1 Ringkasan
- Homepage: https://harborcraftworks.example — tanpa redirect — judul "Terracotta Rainscreens - Curtain Walls | Harbor Craft Works".
- TIDAK ADA banner cookie, modal, pop-up, sign-in wall, atau bot check di keenam halaman mana pun. Tidak ada panel yang tetap menempel. Header TIDAK menempel saat scrolling: header tidak ada di sebagian besar viewport yang di-scroll dan muncul lagi hanya di atas.
- Pengguliran lambat dan tidak merata: dua bagian horizontal yang pinned menghabiskan banyak langkah ("Where art meets technology" 01 Materials/02 Systems/03 Services; "Our Architectural Terracotta Projects"), scroll vertikal menggerakkan konten ke samping, teks terpotong di tepi. Footer tercapai hanya setelah sekitar 27 langkah.
- Bagian atas SEPENUHNYA PUTIH KOSONG pada pemuatan pertama dan setelah reload (0 gambar terdekod); setelah Home bagian atas hitam: header "Harbor Craft Works", nav "Design & Innovation", "Our Products", "Featured Projects", "Get In Touch", "Blog", "Download Center", strip foto fasad terakota oranye dan biru.
- H1 "Purpose | Passion | Legacy" — listing-only (tidak pernah sepenuhnya SEEN, hanya fragmen animasi setelah Home).
- H2 "Selected Projects" SEEN; H3 "Ridgeview Tech", "Garden Loggia", "105 Tide Street" (sebagian terpotong), "60 Ganton St" SEEN. H2 "Introducing Formwork+" listing-only (area gambar kosong hitam besar; gambar pending 1.746×1.219). H2 "Where art meets technology" SEEN; H2 "Materials"/"Systems"/"Services" SEEN; H2 "Our People" SEEN; H2 "Our Architectural Terracotta Projects" SEEN; H3 "Marlowe University", "Beacon House", "555 Greenfield St" SEEN; H3 proyek lain listing-only ("The Harbor Life Building", "The Marker", "10 Jasper Street", "P.S. 47 The Civic Sign Museum"). H2 "Our Process" SEEN, H3 "Our Design Approach" SEEN, H4 "Innovate" listing-only. H2 footer "Sitemap", "Corporate Headquarters", "Australian Headquarters", "Connect With Us" SEEN.
- TANPA harga. Penawaran: "Formwork+", sistem rainscreen terakota dan curtain-wall; sub-item listing-only "Aesthetic Options", "Customization", "Environmental Sustainability", "Design Versatility", "Cladding Systems", "Custom Building Solutions", "Engineering Support", "Project Management". TIDAK ADA testimoni.
- Footer SEEN: "2047 Kiln Road", "Laurel Hill, XX 00000", "T (555) 014-4510", "hello@harborcraftworks.example", "Harbor Craft Works Australia", "294 Cliffside Road", "Bayview, XX 0000", "Phone: 02-5550 8386", "Copyright 2026 Harbor Craft Works, Inc. All rights reserved."
- 1 video, 0 iframe (listing; tidak ada video terlihat diputar, tidak ada kontrol). Teks fade-in dari kontras sangat rendah.
- /pricing /about /careers 404 — H1 "Oh no!" listing-only, screenshot putih kosong, "We can't seem to find the page you're looking for.", judul "Not found". /blog → /blog/ H1 "Harbor Craft Works in the Media: Publications & Editorial Features" listing-only. /contact → /get_in_touch/ H1 "Get In Touch" listing-only.

## §2 Struktur halaman
- `index.html` — homepage (header tidak menempel + hero hitam + "Selected Projects" + "Introducing Formwork+" + dua bagian horizontal pinned + "Our People" + "Our Process" + panel video + footer).
- `pricing.html` — 404 (H1 "Oh no!" listing-only; tanpa pricing/harga).
- `about.html` — 404 (H1 "Oh no!" listing-only; tanpa konten about).
- `blog.html` — H1 "Harbor Craft Works in the Media: Publications & Editorial Features" listing-only + "Categories:" + artikel pertama listing-only.
- `contact.html` — H1 "Get In Touch" listing-only + "Contact Us" + kantor pusat Amerika Utara + panel formulir berlabel.
- `careers.html` — 404 (H1 "Oh no!" listing-only; tanpa konten careers).
- `style.css` — gaya (gelap #1d1d1d, #1a1a1a; token terukur dari terminal).
- `script.js` — catatan + penanda bagian scroll-driven.

## §3 Homepage
- Bagian atas seperti yang terlihat: pada pemuatan pertama dan setelah reload screenshot sepenuhnya putih dan kosong, dengan 0 gambar terdekod; header, navigasi, H1, dan sub-copy tidak terlihat. Setelah Home, bagian atas hitam: header dengan "Harbor Craft Works" dan navigasi "Design & Innovation", "Our Products", "Featured Projects", "Get In Touch", "Blog", "Download Center", strip foto fasad terakota oranye dan biru di bawah, dan H1 serta sub-copy hanya sebagai teks samar, fragmentaris, dan kontras rendah.
- H1 "Purpose | Passion | Legacy" — listing-only.
- Ringkasan: Harbor Craft Works sebagai pembuat terkemuka sistem rainscreen terakota arsitektural dan curtain-wall, dengan tujuan menginspirasi arsitektur yang indah dan berkelanjutan.
- "Selected Projects" + 4 H3 SEEN. "Introducing Formwork+" listing-only + area gambar kosong hitam besar. "Where art meets technology" + "Materials"/"Systems"/"Services" + sub-item listing-only. "Our People". "Our Architectural Terracotta Projects" + 3 H3 SEEN + 4 H3 listing-only. "Our Process" + "Our Design Approach" + "Innovate" listing-only.
- Footer seperti di §1.

## §4 Sub-halaman
- /pricing: H1 "Oh no!" — listing-only, tidak SEEN; screenshot putih kosong. Salinan atas diringkas: halaman 404, "We can't seem to find the page you're looking for." Judul "Not found", tanpa redirect. Retry: 404 dan screenshot kosong yang sama.
- /about: H1 "Oh no!" — listing-only, tidak SEEN; screenshot putih kosong. Salinan atas dan pesan yang sama seperti /pricing. Judul "Not found", tanpa redirect.
- /blog: H1 "Harbor Craft Works in the Media: Publications & Editorial Features" — listing-only, tidak SEEN. Screenshot pertama putih kosong; pada observasi kedua header muncul abu-abu gelap, dengan pita putih di tempat H1 seharusnya berada, area hitam di bawah, dan "Categories:" terlihat di bawah. Kategori listing-only "Editorials", "Awards", "Blog", "Videos"; artikel pertama listing-only tentang University of Chicago dan Vice President of Sales baru. Redirect ke /blog/, judul "Terracotta Exteriors Blog | Harbor Craft Works".
- /contact: redirect ke /get_in_touch/. H1 "Get In Touch" — listing-only, tidak SEEN; screenshot putih kosong pada kedua observasi. Salinan atas diringkas hanya dari listing: "Contact Us", kantor pusat Amerika Utara di Mount Laurel, NJ, telepon (555) 014-4510 dan email hello@harborcraftworks.example, diikuti orang-orang listing-only dan formulir proyek berjudul "Tell us about your project". Judul "Architectural Terracotta - Cladding | Harbor Craft Works".
- /careers: H1 "Oh no!" — listing-only, tidak SEEN; screenshot putih kosong. Salinan atas dan pesan yang sama seperti /pricing. Judul "Not found", tanpa redirect.

## §5 Media dan animasi — ringkasan
- Video: 1 di listing; 4 di HTML mentah (lihat §12). Iframe: 0 di listing; 1 di HTML mentah (tag manager noscript, tak terlihat — lihat §12). Gambar: 74 `<img>` di HTML mentah; browser: 0 terdekod di atas pada pemuatan pertama dan setelah reload.
- Animasi teramati browser: teks fade-in dari kontras sangat rendah menjadi terbaca (sub-copy hero, salinan "Our People", salinan "Our Architectural Terracotta Projects"), huruf hero muncul sebagai fragmen, dua bagian horizontal dan karusel proyek bergerak ke samping saat halaman di-scroll ke bawah, dan gambar dimuat bertahap. Tidak ada durasi yang diukur dari browser.
- Kegagalan: bagian atas sepenuhnya putih dan kosong pada pemuatan pertama dan setelah reload; gambar "Formwork+" dilaporkan pending (1.746×1.219) dan areanya tetap besar dan hitam; area kosong hitam besar juga muncul di transisi dari "Services" ke "Our People".

## §6 Warna dan tipografi (terukur dari terminal)
- Warna token: #1d1d1d (37×, header/latar gelap), #1a1a1a, #039121, #bd2b06, #959595, #f01818.
- Font: Grotesk Sans, Arial, Helvetica, sans-serif.

## §7 Animasi — ringkasan
- Keyframes di CSS: fadeInByChars (animasi hover judul kartu proyek, 1.2s ease forwards, delay per karakter .2s+); swiper-preloader-spin (1s linear infinite).
- Transisi terukur: .2s–1.5s; easing tersering cubic-bezier(.165,.84,.44,1) (131×), cubic-bezier(.77,0,.175,1) (37×), cubic-bezier(.45,0,.55,1) (30×); kemunculan elemen proyek homepage: opacity/filter/transform 1.5s cubic-bezier(.165,.84,.44,1).
- prefers-reduced-motion: TIDAK ADA di CSS (0 aturan).
- .SliderScroll__Sticky position:sticky, top:0 — mekanisme bagian horizontal pinned, terverifikasi di CSS.
- .Loader position:fixed, background putih, 100vh, z-index 999 — loader layar penuh di CSS (durasi tidak terukur).
- .Header position:fixed di CSS (opacity .9, z-index 6) — TETAPI header tidak terlihat menempel saat scrolling di browser (lihat §12); build mengikuti observasi browser.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Header (tidak menempel saat scroll) | tidak tercatat (header tidak terlihat menempel saat scrolling — teramati browser; .Header position:fixed di CSS, lihat §12) | tidak tercatat | Belum terverifikasi |
| 2 | Bagian horizontal pinned "Where art meets technology" (scroll vertikal → konten ke samping) | terikat posisi scroll (.SliderScroll__Sticky position:sticky, top:0, terverifikasi di CSS) | tidak berlaku (terikat posisi scroll) | Terverifikasi |
| 3 | Bagian horizontal pinned "Our Architectural Terracotta Projects" | terikat posisi scroll (.SliderScroll__Sticky position:sticky, top:0, terverifikasi di CSS) | tidak berlaku (terikat posisi scroll) | Terverifikasi |
| 4 | Kemunculan elemen proyek homepage (fade-in) | 1.5 detik (opacity/filter/transform, terverifikasi di CSS) | cubic-bezier(.165,.84,.44,1) | Terverifikasi |
| 5 | Judul kartu proyek saat hover (fadeInByChars) | 1.2 detik (terverifikasi di CSS) | ease | Terverifikasi |
| 6 | Loader putih (.Loader position:fixed, 100vh) | tidak tercatat (durasi loader tidak terukur; atas putih kosong pada pemuatan pertama + reload) | tidak tercatat | Belum terverifikasi |
| 7 | 4 `<video>` di HTML mentah | 4 `<video>` di HTML mentah (muted, autoplay, loop, playsinline) | 4 `<video>` di HTML mentah (muted, autoplay, loop, playsinline) | Terverifikasi |
| 8 | Gambar dimuat bertahap | tidak tercatat (durasi pemuatan tidak tercatat) | tidak tercatat | Belum terverifikasi |
| 9 | prefers-reduced-motion di CSS | tidak ada prefers-reduced-motion di CSS | tidak ada prefers-reduced-motion di CSS | Terverifikasi |
| 10 | Tidak ada gerakan lain teramati | tidak ada gerakan teramati (teramati browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=7, B=3, X=0. Filled: 14/20.

## §9 Media
- Video: 1 di listing (tidak terlihat diputar, tanpa kontrol); 4 di HTML mentah (3× Homepage__Section2ItemVideo + 1× Homepage__Section4Video, semua muted autoplay loop playsinline). Iframe: 0 di listing; 1 di HTML mentah (tag manager noscript, display none, tak terlihat).
- Gambar: 74 `<img>` di HTML mentah; browser 0 terdekod di atas pada pemuatan pertama dan setelah reload; gambar "Formwork+" pending (1.746×1.219).
- Area kosong hitam besar di transisi dari "Services" ke "Our People".

## §10 Testimoni
- Tidak ada testimoni yang ditemukan di listing atau di screenshot mana pun; tidak ada nama testimoni.

## §11 Harga
- Homepage: tidak ada harga persis di mana pun — dinyatakan eksplisit, tidak ada.
- /pricing, /about, /careers: halaman 404 — tidak ada pricing, harga, atau konten lain yang terlihat. /blog dan /contact: tidak ada harga.

## §12 Catatan dan perbedaan
- **Terminal OK:** homepage 830.553 byte; CSS 1 file, 596.404 karakter (static site framework). H1 mentah ×2; video mentah 4; iframe mentah 1; img mentah 74.
- **Raw vs browser — H1:** HTML mentah memuat H1 BERSARANG ganda dengan teks yang sama ("Purpose | Passion | Legacy" di dalam `<h1 class="Homepage__BannerTitle">`) — listing browser menghitung 1 H1. Build memakai 1 H1.
- **Raw vs browser — video:** listing 1 video; HTML mentah 4 `<video>` (3× Homepage__Section2ItemVideo + 1× Homepage__Section4Video, semua muted autoplay loop playsinline). Build memakai 1 panel video mengikuti listing.
- **Raw vs browser — iframe:** listing 0 iframe; HTML mentah 1 iframe (googletagmanager.com/ns.html, height 0, display none, aria-hidden — bukan iframe konten). Tidak dibangun.
- **Header:** .Header position:fixed ADA di CSS (opacity .9, z-index 6), tetapi browser mengamati header tidak ada di sebagian besar viewport yang di-scroll (logo/nav ber-opacity 0 sampai class .visible; kemungkinan disembunyikan JS). Build mengikuti observasi browser (header statis di atas).
- **Judul tab:** homepage "Terracotta Rainscreens - Curtain Walls | Harbor Craft Works"; /pricing /about /careers "Not found"; /blog "Terracotta Exteriors Blog | Harbor Craft Works"; /contact "Architectural Terracotta - Cladding | Harbor Craft Works".
- **Redirect:** /blog redirect ke /blog/ (trailing slash); /contact redirect ke /get_in_touch/; lainnya tanpa redirect.
- **§8A counts:** V=7, B=3, X=0. Filled: 14/20.
