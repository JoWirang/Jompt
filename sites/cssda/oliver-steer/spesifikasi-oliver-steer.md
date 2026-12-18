# Spesifikasi — Meridian Studio Plus (batch 237, #1183)

Situs: https://meridianstudioplus.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## §1 Ringkasan
- Homepage: https://meridianstudioplus.example — tanpa redirect — judul "Meridian Studio Plus | Award-Winning Interior Design & Interior Architecture".
- TIDAK ADA banner cookie, modal, pop-up, sign-in wall, atau bot check di keenam halaman mana pun. Satu-satunya overlay layar penuh adalah splash loading singkat di setiap pemuatan halaman: latar pucat dengan monogram emas "OS" terpusat, tanpa teks dan tanpa tombol. Splash hilang sendiri setelah sekitar lima detik dan tidak pernah ditutup.
- Header dengan logo, navigasi, dan tautan "Request a consultation" tetap terlihat di atas saat scrolling. Footer tercapai setelah sekitar sebelas langkah scroll.
- H1 teks persis, SEEN: "Award-winning design. Exquisite interiors." (di HTML mentah: `<b>Award-winning</b> design. Exquisite interiors.`).
- Layanan unggulan, TANPA harga: "Interior Design", "Interior Architecture", "Furniture Design", "Upholstery & Soft Furnishings". Tidak ada produk yang dijual dan tidak ada harga yang muncul.
- Proyek portofolio unggulan, tanpa harga: "Country House", "Yorkshire Dales Retreat", "Georgian Town House", "Lake District Mansion", "Modern Georgian Residence", "Cheshire Residence", "Country House Estate".
- Nama testimoni saja (9): Mr & Mrs Handley; Mr & Mrs Pope; Mr & Mrs Poli; Mr Wilson; Mr & Mrs Dodgson; Mr Smart; Mr & Mrs McLachlan QC; Mr M Halsall; Mr & Mrs Trevis. Isi kutipan TIDAK tercatat dan TIDAK dibangun.
- Detail kontak footer, string persis: "01704790330"; "hello@meridianstudioplus.example"; "Lancashire, Cheshire & London"; "©OJAS Limited2026. A company registered in England and Wales. Company no. 09858579".
- 0 video dan 0 iframe terdaftar di listing halaman.
- /pricing + /careers: area utama putih kosong dengan elemen H1 KOSONG, judul tab "Page not found" (tidak ada pesan 404 yang terlihat); /about → /about/ H1 "About Meridian Studio Plus" SEEN; /blog → /blog/ H1 "Blog" SEEN (Archive "June 2020", "July 2013", Categories "No categories"); /contact → /contact/ H1 "Request a consultation" SEEN, tidak ada formulir di tampilan atas.

## §2 Struktur halaman
- `index.html` — homepage (header + hero + H1 + intro + "Discover Our Portfolio" + layanan + portofolio + testimoni nama saja + "Get In Touch" + footer; splash loading).
- `pricing.html` — H1 kosong + area utama putih kosong; judul tab "Page not found | Meridian Studio Plus".
- `about.html` — H1 "About Meridian Studio Plus" SEEN + ringkasan.
- `blog.html` — H1 "Blog" SEEN + "Latest Articles" + Archive (June 2020, July 2013) + Categories ("No categories").
- `contact.html` — H1 "Request a consultation" SEEN + ringkasan + catatan (tanpa formulir di tampilan atas).
- `careers.html` — H1 kosong + area utama putih kosong; judul tab "Page not found | Meridian Studio Plus".
- `style.css` — gaya (putih, emas #d6a243; token terukur dari terminal).
- `script.js` — catatan + splash bergeser ke atas setelah jeda.

## §3 Homepage
- Header: monogram emas, About, Services, Portfolio, Gallery, Contact, tombol pucat "Request a consultation" di kanan.
- Hero: foto besar dengan panah Previous/Next, H1 "Award-winning design. Exquisite interiors.", paragraf pengantar singkat, tautan "Discover Our Portfolio".
- Heading dalam urutan halaman: H1 "Award-winning design. Exquisite interiors." — SEEN; H2 "Meridian Studio Plus" — SEEN; H2 "Discover Our Portfolio" — SEEN; H2 "Services" — SEEN; H3 "Interior Design" — SEEN; H3 "Interior Architecture" — SEEN; H3 "Furniture Design" — SEEN; H3 "Upholstery & Soft Furnishings" — SEEN; H2 "Client Testimonials" — SEEN; H2 "Get In Touch" — SEEN; H4 "Get in touch" — SEEN; H4 "Legal" — SEEN; H4 "About" — SEEN; H4 "Services" — SEEN.
- Ringkasan: interior bespoke pemenang penghargaan yang disesuaikan dengan gaya hidup dan aspirasi klien, menggabungkan kemewahan, keanggunan abadi, dan pengerjaan yang teliti untuk mengubah rumah.
- Layanan (4, tanpa harga); portofolio (7 proyek, tanpa harga); testimoni (9 nama saja); footer (telepon, email, wilayah, ©OJAS Limited2026).
- Video logo di header: 1 `<video>` di HTML mentah (logo-video.mp4, autoplay="false", muted, paused) — dibangun sebagai panel berlabel.

## §4 Sub-halaman
- /pricing: TIDAK ADA teks H1 — halaman memuat elemen H1 kosong; tidak ada salinan atas yang terlihat; area utama antara header dan footer putih kosong, judul tab "Page not found". Dicoba ulang satu kali, hasil yang sama.
- /about (redirect /about → /about/ trailing slash): H1 "About Meridian Studio Plus" SEEN. Salinan atas diringkas: studio menyajikan dirinya sebagai salah satu desainer interior terkemuka di Inggris, menciptakan interior dan properti pemenang penghargaan yang indah dengan material dan pengerjaan terbaik, menawarkan layanan bespoke tanpa kompromi, dari transformasi ruangan hingga renovasi properti menyeluruh.
- /blog (redirect /blog → /blog/): H1 "Blog" SEEN. Salinan atas diringkas: undangan untuk menemukan inspirasi interior dan komentar tentang kehidupan mewah, termasuk tulisan pemikiran oleh Meridian Studio Plus, berita industri, dan update proyek. Fakta kunci: heading "Latest Articles", "Archive", "Categories"; Archive "June 2020" dan "July 2013"; Categories "No categories"; tidak ada judul artikel yang terlihat di tampilan atas.
- /contact (redirect /contact → /contact/): H1 "Request a consultation" SEEN. Salinan atas diringkas: undangan untuk menghubungi tentang proyek, ide, atau komisi, dengan menelepon atau mengirim email memakai detail di bawah. Fakta kunci: tidak ada formulir kontak yang terlihat di tampilan atas; detail kontak footer "01704790330", "hello@meridianstudioplus.example", "Lancashire, Cheshire & London".
- /careers: TIDAK ADA teks H1 — elemen H1 kosong; area utama putih kosong, judul tab "Page not found". Dicoba ulang satu kali, hasil yang sama.

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 1 di HTML mentah (logo-video.mp4 di header, autoplay="false", muted, paused). Iframe: 0 di listing; 0 di HTML mentah. Gambar: 14 `<img>` di HTML mentah; browser 2–3 terdekod, 0 pending, 0 tidak tersedia.
- Animasi teramati browser: karusel hero berganti slide tanpa klik ("Yorkshire Dales Retreat" ke "Country House", kembali ke "Yorkshire Dales Retreat" setelah Home ditekan); karusel testimoni menampilkan klien berbeda pada tampilan berikutnya (Mr M Halsall) tanpa klik. Tidak ada interval atau durasi yang diukur.
- Area putih besar terlihat di bawah gambar "Interior Architecture" dalam satu tampilan — tampak sebagai spasi layout, bukan gambar gagal yang terkonfirmasi.
- Varian setelah reload: splash muncul lagi dan hilang sendiri; atas identik — H1 yang sama, slide hero pertama yang sama "Yorkshire Dales Retreat", navigasi yang sama, tidak ada banner.

## §6 Warna dan tipografi (terukur dari terminal)
- Warna tersering di CSS: #fff (79×), #000 (32×), #d8d8d8 (19×), #d6a243 (emas, 14×), #2f3336 (12×), #fafafa (10×), #2d3142, #6f4207.
- Font: "proxima-nova", sans-serif; "utopia-std-display", serif.
- Container: .site-header__container max-width 1412px.
- Splash: .partial__splash position:fixed, background #f4f4f4, z-index 100. Header: .site-header position:relative (TIDAK ADA aturan fixed/sticky untuk header di CSS).

## §7 Animasi — ringkasan
- Keyframes (8 di CSS): lightbox-zoom-in, lightbox-zoom-out, logo--pulse, overlay-menu__fade-in-animation, show-content-image, swiper-preloader-spin, turn-off-visibility, turn-on-visibility.
- Animasi terukur: logo--pulse 2s infinite (0% opacity .25, 50% opacity 1, to opacity .25); overlay-menu fade-in .1s ease-out; show-content-image .4s; lightbox-zoom-in .4s; swiper-preloader-spin 1s linear infinite; turn-on/off-visibility .25s/.35s/.4s; splash transition transform .8s cubic-bezier(.77,0,.175,1) (--on-load 1s; .hidden translateY(-100%)); splash img transition all .2s cubic-bezier(.25,.8,.25,1), delay .25s.
- Transisi tersering: .2s (62×, cubic-bezier(.25,.8,.25,1) 56×); .3s, .65s, .15s, .1s, .5s, .8s.
- Easing tersering: cubic-bezier(.25,.8,.25,1) (56×), linear (25×), ease-out (17×), ease-in-out (14×), ease-in (13×), ease (10×).
- prefers-reduced-motion: ADA (7 aturan) di CSS.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Splash loading (monogram OS, hilang sendiri ~5 detik) | ~5 detik (teramati browser) | tidak tercatat | Belum terverifikasi |
| 2 | Splash exit (transform) | .8s / 1s (terukur di CSS) | cubic-bezier(.77,0,.175,1) | Terverifikasi |
| 3 | Logo monogram pulse (logo--pulse) | 2s infinite (terukur di CSS) | ease (default CSS) | Terverifikasi |
| 4 | Header tetap terlihat saat scrolling | tidak tercatat (tanpa aturan position di CSS; .site-header position:relative) | tidak tercatat | Belum terverifikasi |
| 5 | Karusel hero + testimoni berganti tanpa klik | tidak tercatat (interval tidak terukur) | tidak tercatat | Belum terverifikasi |
| 6 | 1 `<video>` di HTML mentah (logo-video.mp4, autoplay="false", muted, paused) | 1 `<video>` di HTML mentah | 1 `<video>` di HTML mentah | Terverifikasi |
| 7 | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | Terverifikasi |
| 8 | prefers-reduced-motion di CSS | ADA (7 aturan) di CSS | ADA (7 aturan) di CSS | Terverifikasi |
| 9 | Transisi umum di CSS | .2s / .3s / .65s (terukur di CSS) | cubic-bezier(.25,.8,.25,1) | Terverifikasi |
| 10 | Tidak ada gerakan lain teramati | tidak ada gerakan teramati (teramati browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=7, B=3, X=0. Filled: 13/20.

## §9 Media
- Video: 0 di listing; 1 di HTML mentah (`<video src=".../video/logo-video.mp4" class="site-logo__video js-header-logo-video" autoplay="false" webkit-playsinline="true" playsinline="true" muted paused>`). Iframe: 0 di listing; 0 di HTML mentah. Gambar: 14 `<img>` di HTML mentah.
- Tidak ada elemen video atau kontrol video yang teramati di browser; video logo tidak autoplay dan paused.

## §10 Testimoni
- Bagian "Client Testimonials" dengan 9 NAMA saja (lihat §1). Isi kutipan tidak tercatat di laporan dan tidak dibangun — panel catatan "quote text not verified" dibangun di halaman.

## §11 Harga
- Bukan halaman toko; tidak ada produk yang dijual dan tidak ada harga di halaman mana pun.

## §12 Catatan dan perbedaan
- **Terminal OK:** homepage 76.738 byte; CSS 6 file, total 439.735 karakter (main.css 316.655, block-library style.min.css 116.345, typekit fyj4vzt.css 4.824, wp-pagenavi 1.406, simple-load-more 432, glow-worker 156). H1 mentah ×1; video mentah 1; iframe mentah 0; img mentah 14.
- **Raw vs browser — video:** listing 0 video; HTML mentah 1 video (logo-video.mp4, autoplay="false", muted, paused) — dibangun sebagai panel berlabel.
- **Header:** tetap terlihat saat scrolling di browser, tetapi .site-header position:relative di CSS — TIDAK ADA aturan position fixed/sticky untuk header → §8A R4 = 0 per preseden 8peach b229.
- **H1 sub-halaman:** H1 kosong di /pricing dan /careers dibangun sebagai elemen `<h1>` kosong, seperti di listing.
- **Judul tab:** homepage "Meridian Studio Plus | Award-Winning Interior Design & Interior Architecture"; /pricing + /careers "Page not found | Meridian Studio Plus"; /about "About | Meridian Studio Plus | Award-Winning Interior Designer"; /blog "Blog | Meridian Studio Plus"; /contact "Contact | Meridian Studio Plus | Award-Winning Interior Designer".
- **Redirect:** /about, /blog, /contact redirect trailing-slash; /pricing dan /careers tanpa redirect.
- **§8A counts:** V=7, B=3, X=0. Filled: 13/20.
