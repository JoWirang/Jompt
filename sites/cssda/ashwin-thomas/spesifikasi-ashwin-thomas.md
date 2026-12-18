# Spesifikasi — Bramble Labs 67 (batch 227, #1134)

Situs: https://bramblelabs67.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Homepage: latar abu-abu muda/putih; logo "b." kiri atas; nav pil kanan atas "Home", "About", "Works", "Contact"; loader awal logo "b." + "Loading" + persentase (hilang sendiri); H1 "Bramble Labs 67" (dua lapis: outline + solid bertindih) + H4 "Hi, I am" + H2 "I doodle, design, and develop websites."; grafik kubus 3D biru kanan; TANPA tombol CTA di viewport atas.
- Layar loading membawa H1 "Loading pixels 100%" menurut listing browser (di raw HTML elemennya adalah H2 — lihat §12); build memakai level H1 sesuai listing, sehingga index.html memiliki 2 H1.
- Proyek: Verdantia, InfoValley, Disa, Disa Learning App, Gyan Bridge. Bagian "I am" (H2 "I am," / "a developer and designer" / "based in Coastline Province." / "I am an Electrical Engineer"); statistik "2+" Years of Experience, "50+" Projects Done, "10+" Happy Clients, "02" Published Articles, "100%" Dedication.
- Skills: Front-End (HTML5, CSS3, JavaScript, ReactJs, NextJs), Back-End (NodeJs, ExpressJs, MongoDB), Tools (GitHub, Figma, Webflow). Recent Articles 3 judul + tanggal 13/12/11 Dec 2023. Form komentar (Name/Email/Website/Comment + "Submit"). "Get In Touch" + "Thank you for visiting my website!".
- Footer: "Bramble Labs 67", "UI developer, designer", Phone +91 00000 00000, Email hello@bramblelabs67.example, "2026© All rights reserved | Bramble Labs 67.", "Devoleper. Designer." (ejaan apa adanya). TIDAK ADA alamat jalan.
- PageDown dan Home via keyboard TIDAK menggerakkan halaman; aksi scroll berfungsi normal dari atas ke footer.
- /about REAL (H1 "Developer, Designer", H2 "Electrical engineer by degree, developer by choice.", ilustrasi pria berjanggut kaus "NEW YORK" dalam lingkaran biru). /pricing, /blog, /contact, /careers 404 the host (H1 "Page not found"). Tab title: homepage + /about "Bramble Labs 67 | Web developer, Designer"; 404 "Page not found".
- Video: 0 di listing; 0 mentah. Iframe: 0 di listing; 0 mentah.
- TIDAK ADA harga, produk, atau testimoni.

## §2 Struktur halaman
- `index.html` — homepage (loader + hero + My Work + I am + Skills + Recent Articles + komentar + Get In Touch + footer).
- `about.html` — REAL top (H1 + H2 + ilustrasi).
- `pricing.html`, `blog.html`, `contact.html`, `careers.html` — 404 the host (H1 "Page not found").
- `style.css`, `script.js` — gaya + catatan (tanpa interaksi).

## §3 Homepage
- Loader (panel berlabel, hilang sendiri): logo "b." + teks "Loading" + persentase; H1 "Loading pixels 100%" (menurut listing browser).
- Header: logo "b." kiri atas; nav pil kanan atas "Home", "About", "Works", "Contact".
- Hero: kiri H4 "Hi, I am", H1 besar "Bramble Labs 67" dua lapis (outline + solid bertindih), H2 "I doodle, design, and develop websites."; kanan grafik kubus 3D biru (panel berlabel). TANPA tombol CTA di viewport atas.
- H3 "My Work" — 5 proyek (masing-masing H3 + label kategori + ringkasan + tautan "View Project"/"View website"): Verdantia ("Social media app"; aplikasi media sosial — berhubung, berbagi foto/video, mengikuti berita/trend); InfoValley ("Website, Web Application"; laman informasi berbahasa Malayalam — teknologi, bisnis, hiburan); Disa ("Branding, web design, development."); Disa Learning App ("Online Learning Platform"; platform pembelajaran online — kursus dan sumber pendidikan untuk pelajar di India); Gyan Bridge ("Social media app"; aplikasi media sosial — menghubungkan orang di seluruh dunia untuk berbagi pikiran, ide, pengalaman). Tautan "View All Works" di bawah daftar.
- H2 "I am," / "a developer and designer" / "based in Coastline Province." / "I am an Electrical Engineer" + ringkasan (developer dan designer dari Coastline Province, berlatar belakang teknik elektro; berminat menciptakan pengalaman digital yang menarik). Tautan "Download CV" dan "See my work".
- Statistik: "2+" Years of Experience; "50+" Projects Done; "10+" Happy Clients; "02" Published Articles; "100%" Dedication.
- H3 "My Skills" — H3 "Front-End" (HTML5, CSS3, JavaScript, ReactJs, NextJs); H3 "Back-End" (NodeJs, ExpressJs, MongoDB); H3 "Tools" (GitHub, Figma, Webflow).
- H3 "Recent Articles" — "A Guide to the Webflow Design System" (13 Dec, 2023); "How to Write a Website Design Brief (And Why You Need One)" (12 Dec, 2023); "Is the Future of Software Engineering No-Code?" (11 Dec, 2023).
- H3 "Leave a comment" — form Name/Email/Website/Comment + tombol "Submit".
- H3 "Get In Touch" — H3 "Thank you for visiting my website!" + tautan LinkedIn, GitHub, Instagram, Facebook, Twitter.
- Footer: "Bramble Labs 67", "UI developer, designer", "Phone" +91 00000 00000, "Email" hello@bramblelabs67.example, "2026© All rights reserved | Bramble Labs 67.", "Devoleper. Designer." (ejaan apa adanya).
- TIDAK ADA kawasan kosong atau kegagalan di homepage; semua kartu proyek dan gambar terlihat termuat.

## §4 Sub-halaman
- /pricing, /blog, /contact, /careers: 404 the host — H1 "Page not found" + "Looks like you’ve followed a broken link or entered a URL that doesn’t exist on this site." + tautan "“page not found” support guide" (the host). Tab title "Page not found" di keempat halaman. TIDAK ADA konten pricing/blog/contact/careers.
- /about: REAL — H1 "Developer, Designer", H2 "Electrical engineer by degree, developer by choice.", nav "About" disorot, ilustrasi pria berjanggut memakai kemeja "NEW YORK" di kanan dalam lingkaran biru. Satu gambar /about sempat dilaporkan unavailable pada pemuatan pertama, tetapi sudah terdekod pada pengamatan berikutnya (transient). Tab title "Bramble Labs 67 | Web developer, Designer".

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 mentah. Iframe: 0 di listing; 0 mentah. Gambar mentah: 11 `<img>`.
- Animasi terukur (terminal): 4 @bramblelabs67 (arrowFloatAnime, arrowLoadingAnime, maskAnime, rotateAnime); rotateAnime 8s linear infinite (teks tesseract mouse); maskAnime 3s cubic-bezier(0.175,0.885,0.32,1.275) (page mask); arrowFloatAnime 2s ease-out infinite (hover tombol); arrowLoadingAnime 1s ease-out infinite (tombol loading); transisi .4s ease-out, .4s cubic-bezier(0.175,0.885,0.32,1.275), .4s ease-in, .35s ease-in, .5s ease-out, opacity .6s ease-out.
- Loader ADA di HTML mentah (.a-preloader-wrapper position-fixed, .a-loading-text, .a-loading-value; persentase JS-driven, interval tidak terukur).
- Gerakan teramati (browser): hanya persentase loading yang berubah antar pengamatan dan konten yang muncul saat scroll; kubus biru tidak terlihat berubah posisi antara tampilan atas sebelum dan sesudah reload; TIDAK ADA gerakan carousel yang terdeteksi di screenshot statis.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: "Grotesk Sans", "Geometric Sans".
- Warna: teks #020202; latar #fff / #f1f5f9; abu-abu gelap #1b1b1b; abu-abu #e4e4e4 / #788585; biru #36597d / #4f6d7a / #dbe9ee; merah #f04248.
- `prefers-reduced-motion: reduce` TIDAK ADA di CSS (0 aturan).

## §7 Animasi — ringkasan
- Keyframes: arrowFloatAnime, arrowLoadingAnime, maskAnime, rotateAnime (4).
- Deklarasi animation: rotateAnime 8s linear infinite; maskAnime 3s cubic-bezier(0.175, 0.885, 0.32, 1.275); arrowFloatAnime 2s ease-out infinite; arrowLoadingAnime 1s ease-out infinite.
- Transisi: .4s ease-out; .4s cubic-bezier(0.175, 0.885, 0.32, 1.275); .4s ease-in; .35s ease-in; .5s ease-out; opacity .6s ease-out.
- Loader: ADA (.a-preloader-wrapper position-fixed 100vw/100vh, background #edf2f4; .a-page-mask-wrapper position-fixed); persentase loader JS-driven.
- Gerakan: persentase loading berubah; konten muncul saat scroll; kubus statis antar screenshot.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Animasi rotateAnime (8s linear infinite, teks tesseract mouse) | 8 detik | linear | Terverifikasi |
| 2 | Animasi maskAnime (3s cubic-bezier(0.175,0.885,0.32,1.275), page mask) | 3 detik | cubic-bezier(0.175, 0.885, 0.32, 1.275) | Terverifikasi |
| 3 | Animasi arrowFloatAnime (2s ease-out infinite, hover tombol) | 2 detik | ease-out | Terverifikasi |
| 4 | Animasi arrowLoadingAnime (1s ease-out infinite, tombol loading) | 1 detik | ease-out | Terverifikasi |
| 5 | Transisi .4s ease-out | 0,4 detik | ease-out | Terverifikasi |
| 6 | Transisi .4s cubic-bezier(0.175,0.885,0.32,1.275) | 0,4 detik | cubic-bezier(0.175, 0.885, 0.32, 1.275) | Terverifikasi |
| 7 | Loader ADA di HTML mentah (.a-preloader-wrapper, "Loading pixels", % JS-driven) | tidak tercatat (JS-driven) | tidak tercatat (JS-driven) | Terverifikasi |
| 8 | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | Terverifikasi |
| 9 | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | Terverifikasi |
| 10 | 11 `<img>` di HTML mentah | 11 `<img>` di HTML mentah | 11 `<img>` di HTML mentah | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 14/20.

## §9 Media
- Video: 0 di listing; 0 mentah. Iframe: 0 di listing; 0 mentah. Gambar mentah: 11 `<img>`.

## §10 Testimoni
- TIDAK ADA testimoni — tidak ada bagian testimoni yang terlihat.

## §11 Harga
- TIDAK ADA harga yang teramati di homepage — portofolio, bukan toko; tidak ada produk, harga, tombol "buy", atau tabel harga.

## §12 Catatan dan perbedaan
- **Raw vs browser — level loading:** "Loading pixels 100%" tercatat sebagai H1 di listing browser, tetapi di HTML mentah elemennya adalah H2 (`<h2 class="a-loading-text">Loading pixels <span>0%</span></h2>`). Build memakai level H1 sesuai listing browser (index.html memiliki 2 H1: loader + "Bramble Labs 67"); menunggu verifikasi Moy.
- **Raw vs browser — ejaan proyek:** "InfoValley" sesuai listing; di screenshot dieja "Infovalley" — build memakai "InfoValley".
- **Pemetaan label proyek:** label kategori ("Social media app", "Online Learning Platform", "Branding, web design, development.", "Website, Web Application") tercantum di laporan tanpa pemetaan satu-per-satu ke proyek; build memetakannya mengikuti ringkasan proyek.
- **Pemetaan tanggal artikel:** tanggal 13/12/11 Dec 2023 dipasangkan berurutan dengan daftar judul; pemetaan individual tidak tercatat eksplisit di laporan.
- **Raw HTML (terminal):** homepage 71.376 byte; H1 ×1 ("Bramble Labs 67"); H2 ×6 (termasuk "Loading pixels 0%"); 0 `<video>`; 0 `<iframe>`; 11 `<img>`; CSS: 1 file (143.725 karakter).
- **Tab title:** homepage + /about "Bramble Labs 67 | Web developer, Designer"; /pricing, /blog, /contact, /careers "Page not found".
- **Perilaku scroll:** PageDown dan Home via keyboard TIDAK menggerakkan halaman; aksi scroll berfungsi normal.
- **§8A counts:** V=10, B=0, X=0. Filled: 14/20.
