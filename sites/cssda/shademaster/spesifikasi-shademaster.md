# Spesifikasi — Solstice Works Group (batch 251, #1254)

Situs: https://solsticeworksgroup.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK — homepage 81.041 byte; 20 file CSS 350.915 byte).

## §1 Ringkasan
- Homepage: https://solsticeworksgroup.example (tanpa redirect). Judul tab: "Comprehensive Outdoor Roofing for Shade and Comfort". /pricing, /about, /contact, /careers: "Page not found - Solstice Works Group". /blog: "Blog - Solstice Works Group".
- Panel pemblokir: TIDAK ada banner cookie, modal, pop-up, sign-in wall, bot check, atau CAPTCHA yang muncul. Iframe reCAPTCHA ada di listing tetapi TIDAK ada prompt/checkbox/tantangan CAPTCHA yang terlihat. Undangan live-chat kanan bawah saat pertama dimuat ("Hi there! Looking for a bit of guidance? Reach out to us here for a free consultation, no strings attached.") — tidak ditutup/diklik; tetap selama scroll pertama; setelah reload hanya avatar bundar kecil "Online Agent" yang tersisa kanan bawah.
- Yang tetap menempel saat scrolling: header atas putih ("ABOUT US", "ROOFING DESIGNS", logo "Solstice Works Group SHELTER SYSTEMS", "CONTACT US", "02 5550 1480") di setiap screenshot; tab vertikal "START CHAT" fixed tepi tengah-kiri; avatar chat fixed kanan bawah.
- Home bekerja: satu tekanan Home mengembalikan halaman ke atas; setelah Home DAN setelah reload, atas menampilkan seksi biru pucat "AS SEEN ON REMODEL OR REBUILD" / video platform di atas hero H1 (varian — lihat §12).
- H1: "Comprehensive Outdoor Roofing Services across Australia" — level 1, SEEN.
- Heading dalam urutan halaman, semuanya SEEN: H1 "Comprehensive Outdoor Roofing Services across Australia"; H2 "AS SEEN ON REMODEL OR REBUILD"; H2 "Watch Solstice Works Group in Action on National TV!"; H2 "Patios"; H2 "Verandahs"; H2 "Pergolas"; H2 "Alfrescos"; H2 "Carports"; H2 "Gazebos"; H2 "Outdoor Rooms"; H2 "Commercial"; H2 "Vibrant Colours with Long-Term Protection"; H2 "Customisable Structural Styles for Every Space"; H2 "Industry-Leading Warranty & Trusted Dealer Network"; H2 "Roofing Built for Australian Conditions"; H2 "Let’s Build Your Perfect Outdoor Space"; H2 "Request a Solstice Works Group representative to get in touch with you for a free consultation and quote.". "WHAT CAN Solstice Works Group DO FOR YOU?" dan "WHY CHOOSE Solstice Works Group?" adalah TEKS BIASA, bukan heading (keduanya SEEN). "Instagram" / "SOLSTICEWORKSAU" teks biasa SEEN, bukan heading.
- Produk/layanan: 8 layanan (Patios, Verandahs, Pergolas, Alfrescos, Carports, Gazebos, Outdoor Rooms, Commercial), TANPA harga. Masing-masing layanan dengan tautan "DISCOVER …" (mis. "DISCOVER PATIOS"). Hero ditumpuk "PREMIUM" dan H1. 3 jenis atap: "Aluminium Roofing", "Single Skin Roofing", "Insulated Roofing" — tanpa harga.
- NAMA testimoni: tidak ada.
- Detail kontak footer: "CONTACT US ON" / "02 5550 1480" / "OR EMAIL US AT" / "hello@solsticeworksgroup.example"; tel yang sama di header; TANPA alamat pos; satu-satunya kata lokasi "Based in Westbrook Park, Harbourton" di teks pengantar H1; "GET INSPIRED BY FOLLOWING US:", "SIGN UP TO Solstice Works Group NEWSLETTER:" + tombol "SIGN UP", "WEB DESIGN STUDIO".
- Formulir konsultasi: field "First name", "Last name", "Phone number", "E-mail address", "Suburb", "Postcode", "Enquiry type", "Product you are interested in...", "Tell us about your project....." + tombol "SUBMIT".
- Jumlah video dan iframe dari listing halaman: 0 video native; 4 iframe (1 pemutar video video platform, 1 reCAPTCHA, 1 Chat Tab, 1 Chat Invitation). Gambar "play_video" (gambar diam dengan ikon play di atas foto gudang/forklift) — BUKAN elemen video.
- Gerakan/animasi: seksi layanan digerakkan scroll — tampilan sticky/tab memajukan Patios → … → Commercial, label tab "PATIOS"…"COMMERCIAL" di atas seksi itu.
- Kegagalan pemuatan / area kosong: area kosong biru pucat/abu-abu besar di antara slide layanan; area Instagram kosong putih, tanpa gambar; langkah scroll awal area kosong abu-abu besar — kosong pada saat dilihat, BUKAN kegagalan terbukti.

## §2 Struktur halaman
- `index.html` — beranda (header fixed + tab "START CHAT" + avatar chat + seksi "AS SEEN ON" + H1 + 8 layanan + 3 jenis atap + formulir konsultasi + panel iframe + footer tel/email; 0 video, 4 iframe).
- `pricing.html` — 404 (H1 "404" + "Nothing to do here..." + "The page you were looking for doesn't exist anymore. Or maybe it never existed." + tombol "Back to homepage").
- `about.html` — 404, identik.
- `blog.html` — H1 "Blog" + subtitle + "Search the Blog" + field pencarian + "Popular Categories" (6) + sidebar "Recent Posts"; grid post utama kosong putih saat capture; 5 judul post listing-only.
- `contact.html` — 404, identik.
- `careers.html` — 404, identik.
- `style.css` — gaya (header fixed 70px; tab chat; avatar chat).
- `script.js` — catatan (formulir konsultasi tidak mengirim).

## §3 Homepage
- Atas seperti SEEN (keadaan Home/reload): header putih fixed + seksi biru pucat "AS SEEN ON REMODEL OR REBUILD" / video platform di atas hero H1, thumbnail video platform dimuat ("Patio Lane, Coral Beach", "Coreform Insulated Panel", tombol play merah + "Watch on video platform").
- H1: "Comprehensive Outdoor Roofing Services across Australia" — SEEN.
- Heading dalam urutan halaman: lihat daftar lengkap di §1 (H1 + 16 H2).
- Sub-copy: teks pengantar H1: "At Solstice Works Group, we specialise in high-quality roofing systems for your outdoor spaces." dan "Based in Westbrook Park, Harbourton, every Solstice Works Group panel is crafted using genuine SteelGuard® coating". Hero ditumpuk "PREMIUM" dan H1; masing-masing dari 8 layanan dengan tautan "DISCOVER …".
- Produk/layanan: 8 layanan + 3 jenis atap — tanpa harga.
- Footer: tel "02 5550 1480", email "hello@solsticeworksgroup.example"; tanpa alamat pos.
- Varian: pemuatan pertama viewport hanya menampilkan header + hero H1, TANPA seksi "AS SEEN ON" — build mengikuti keadaan Home/reload; varian pemuatan pertama dicatat di §12.

## §4 Sub-halaman
- /pricing, /about, /contact, /careers: 404 identik (H1 "404" SEEN + "Nothing to do here..." + "The page you were looking for doesn't exist anymore. Or maybe it never existed." + tombol "Back to homepage").
- /blog: H1 "Blog" SEEN + subtitle "Your go-to source for everything outdoor living — expert advice, design inspiration, product spotlights, and seasonal guides to help you create your perfect outdoor space." + "Search the Blog" + field pencarian + "Popular Categories" ("Aluminium vs Steel Roofing", "Pergolas vs Verandahs", "Aluminium", "Shade Structures", "Outdoor Living", "Roofing Materials") + sidebar "Recent Posts"; grid post utama kosong putih saat capture; 5 judul post listing-only ("Comparing Aluminium vs Steel Roofing: Which Is Right for Your Outdoor Space?", "Pergolas vs Verandahs: Which Outdoor Structure Suits Your Home?", "Why Choose Aluminium Over Steel for Your Outdoor Roof?", "10 Outdoor Entertaining Area Ideas for Your Home", "What Is A Gazebo? 7 Reasons To Add A Gazebo To Your Backyard").

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 `<video>` di HTML mentah. Iframe: 4 di listing (1 video platform, 1 reCAPTCHA, 1 Chat Tab, 1 Chat Invitation); 2 `<iframe>` di HTML mentah (video platform + tag manager noscript; iframe chat disuntik JS). Gambar: 8 `<img>` di HTML mentah.
- Gerakan: seksi layanan scroll-driven (sticky/tab).
- Loading: area kosong di antara slide layanan dan area Instagram — kosong saat capture, BUKAN kegagalan terbukti.

## §6 Warna dan tipografi (terukur dari terminal)
- CSS: 20 file, 350.915 byte / 350.932 karakter (FVM minified). Inline `<style>`: 6 blok, 14.400 karakter.
- Font: "Text Sans" (Helvetica, Arial, sans-serif) dan "Display Sans" (sans-serif).
- Warna dominan dari CSS: #929496, #7ca5ba, #545759, #83b1c8, #e3e4e5, #e8410d, #f1f1f2.
- Header: .header_box position:fixed, height 70px, width 100%, top 0 (terverifikasi di CSS).

## §7 Animasi — ringkasan
- Keyframes di CSS: 11 — "arrow_amin", "blink", "fa-spin", "lightbox-zoom-in", "lightbox-zoom-out", "overlay-menu__fade-in-animation", "sbi-sk-scaleout", "show-content-image", "spin", "turn-off-visibility", "turn-on-visibility".
- Animasi terukur: "fa-spin 1s infinite steps(8)" dan "fa-spin 2s infinite linear"; "arrow_amin 5s linear 0s infinite"; "1s ease-in-out infinite sbi-sk-scaleout"; "lightbox-zoom-in .4s"; "turn-on-visibility .25s/.35s/.4s"; "turn-off-visibility .25s/.35s/.4s"; "overlay-menu__fade-in-animation .1s ease-out"; "show-content-image .4s".
- Transisi: 0,1s–1s, dominan "ease-in-out" (×230), "cubic-bezier(.7,.01,.3,1)" (×15), "cubic-bezier(.63,.64,.3,1)" (×6), "cubic-bezier(.7,0,.36,.63)" (×6).
- Aturan position:fixed: .header_box (header, top 0), .sticky_tag_menu.fixed .all (top 48px), .hp_blocks_title (top 50vh), .hp_banner .img_wrap (hero, top 70px), .modal, .modal-backdrop, .dropdown-backdrop, .wp-lightbox-overlay.
- prefers-reduced-motion: ADA (8 penyebutan di CSS, termasuk "@solsticeworksgroup not (prefers-reduced-motion)" ×6).
- Gerakan browser: seksi layanan scroll-driven.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Header fixed (.header_box position:fixed, height 70px, terverifikasi di CSS) | tidak berlaku (header fixed, terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 2 | Hero image fixed (.hp_banner .img_wrap position:fixed, top 70px, terverifikasi di CSS) | tidak berlaku (hero image fixed, terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 3 | Seksi layanan sticky/tab (terikat posisi scroll) | tidak berlaku (terikat posisi scroll, terverifikasi di browser) | tidak berlaku (terikat posisi scroll) | Terverifikasi |
| 4 | Animasi fa-spin 2s linear infinite (terverifikasi di CSS) | 2 detik (animation: fa-spin 2s infinite linear) | linear | Terverifikasi |
| 5 | Animasi arrow_amin 5s linear infinite (terverifikasi di CSS) | 5 detik (animation: arrow_amin 5s linear 0s infinite) | linear | Terverifikasi |
| 6 | Animasi sbi-sk-scaleout 1s ease-in-out infinite (terverifikasi di CSS) | 1 detik (animation: 1s ease-in-out infinite sbi-sk-scaleout) | ease-in-out | Terverifikasi |
| 7 | Animasi lightbox-zoom-in .4s (terverifikasi di CSS) | 0,4 detik (animation: lightbox-zoom-in .4s) | ease (nilai default CSS) | Terverifikasi |
| 8 | Transisi umum all .3s ease-in-out (terverifikasi di CSS) | 0,3 detik (transition: all .3s ease-in-out) | ease-in-out | Terverifikasi |
| 9 | 0 `<video>` di listing dan di HTML mentah | tidak berlaku (0 video di listing dan di HTML mentah, terverifikasi) | tidak berlaku (tidak ada video) | Terverifikasi |
| 10 | prefers-reduced-motion di CSS | tidak berlaku (ADA di CSS — 8 penyebutan, terverifikasi) | tidak berlaku (tidak ada animasi yang diredam) | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 20/20.

## §9 Media
- Video: 0 di listing; 0 `<video>` di HTML mentah. Iframe: 4 di listing (video platform, reCAPTCHA, Chat Tab, Chat Invitation); 2 `<iframe>` di HTML mentah (video platform https://solsticeworksgroup.example + tag manager noscript; iframe chat disuntik JS). Gambar: 8 `<img>` di HTML mentah.
- Iframe dibangun sebagai panel berlabel; gambar "play_video" dibangun sebagai panel foto berlabel, BUKAN elemen video.

## §10 Testimoni
- Tidak ada nama testimoni.

## §11 Harga
- Tidak ada harga di mana pun (8 layanan dan 3 jenis atap tanpa harga).
- Literal "USD" ×0 di HTML mentah.

## §12 Perbedaan dan catatan
- VARIAN: pemuatan pertama viewport hanya menampilkan header + hero H1, TANPA seksi "AS SEEN ON"; setelah Home DAN setelah reload, atas menampilkan seksi biru pucat "AS SEEN ON REMODEL OR REBUILD" / video platform di atas hero H1 — build mengikuti keadaan Home/reload; varian pemuatan pertama dicatat di sini.
- Raw vs browser — iframe: mentah 2 (video platform + tag manager noscript); listing 4 (video platform + reCAPTCHA + Chat Tab + Chat Invitation — iframe chat disuntik JS) — build memakai 4 panel berlabel mengikuti listing.
- Raw vs browser — H1: mentah ×1 ("Comprehensive Outdoor Roofing Services across Australia") — konsisten dengan listing.
- Raw vs browser — video: mentah 0 `<video>` — konsisten dengan listing (0 video native).
- Judul tab: beranda "Comprehensive Outdoor Roofing for Shade and Comfort"; /pricing, /about, /contact, /careers "Page not found - Solstice Works Group"; /blog "Blog - Solstice Works Group" — dibangun di <title> masing-masing halaman.
- Teks pengantar H1 dibangun dari dua kalimat yang dikutip di laporan; kalimat lengkapnya terpotong di listing halaman.
- "WHAT CAN Solstice Works Group DO FOR YOU?" dan "WHY CHOOSE Solstice Works Group?" adalah teks biasa, bukan heading — dibangun sebagai teks biasa.
- Area kosong (di antara slide layanan, area Instagram, langkah scroll awal) — kosong saat capture, BUKAN kegagalan terbukti; dicatat, tidak dibangun sebagai panel kegagalan.
