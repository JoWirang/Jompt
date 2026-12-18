# Prompt Final — Beacon Labs Group (batch 254, situs #1268, CSSDA)

Replika 1:1 situs https://beaconlabsgroup.example berdasarkan observasi visual langsung 30 Nov 2026 dan inspeksi terminal 30 Nov 2026. Semua copy di bawah ini diambil dari laporan inspeksi; jangan mengarang teks, harga, atau nama yang tidak tercatat di laporan.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://beaconlabsgroup.example — dicek terminal 30 Nov 2026, homepage 70.027 byte, CSS utama 510.612 karakter + 8 blok `<style>` inline 15.644 karakter.
- Font: "caecilia" (serif), "gilroyextrabold", "gilroylight".
- Warna token: #004067, #00263E, #0A355E, #3A99AE, #FFCB50, #FFCE52.
- Durasi & easing: transisi umum .4s (129×); circle-animation 1.4s/1.8s/2s delay .4s linear forwards (stroke-dashoffset SVG); swiper-preloader-spin 1s steps(12, end) infinite; fade opacity .4s delay .1s ease; transisi warna/latar .3s ease; hamburger .1s/.12s ease-in/out; opacity .25s linear; opacity 0.5s cubic-bezier(0.4, 0, 0.2, 1); 200ms top/transform.
- Header: TIDAK ADA aturan position untuk header di CSS (konsisten dengan observasi browser: header tidak fixed). position:fixed ×5 di CSS adalah overlay video/modal.
- prefers-reduced-motion: TIDAK ADA (0 penyebutan).
- Yang BELUM TERAMATI: interval auto-advance carousel (tidak ada — manual); durasi hitung statistik (tidak ada animasi hitung); durasi scroll reveal.

## Struktur
- 6 halaman: index.html (beranda), pricing.html, blog.html (404 situs identik), about.html, contact.html, careers.html (nyata).
- Header TIDAK fixed: logo "Beacon Labs Group", navigasi "What We Do", "Properties", "About", "Log In", "Search" (dropdown sesuai §2 spesifikasi).
- Footer (semua halaman): "© COPYRIGHT 2026 Beacon Labs Group, INCORPORATED", "BROKER LICENSE NO.: 471.022774", "DESIGNATED MANAGING BROKER: TIMOTHY S. Beacon Labs Group", tautan Investors, Careers, Contact Us, Facebook, Instagram, "LinekdIn" (ejaan asli situs), YouTube, SITEMAP, ACCESSIBILITY STATEMENT, NON-DISCRIMINATION POLICY, TERMS OF USE, PRIVACY POLICY. Tanpa alamat/tel/email di footer.

## Beranda (urutan)
- Hero: "In Real Estate,", H1 "We are the Name You Trust", "For over 130 years, Beacon Labs Group has shaped Chicago's skyline…", tombol "View Our Properties", panel video Vimeo berlabel.
- H2 "Our Expertise" + carousel 4 slide (01 Investment Management, 02 Property Management, 03 Development, 04 Commercial Finance Group) + Previous/Next + 01/04.
- H2 "Creating Lasting Value" + statistik 133 Years, 4,600+, $500 Million.
- H2 "Find a Property" + formulir Search by Name or Keyword, Property Type, Search.
- H2 "Why Beacon Labs Group?" (Experience, Expertise, Integrity, Legacy).
- H2 "The Latest" + 3 H3 berita (1 SEEN, 2 listing-only).
- H2 "Our Investors". Strip "Keep Tabs on Us" (teks polos).

## Sub-halaman
- /pricing, /blog: H1 "Page Not Found", "Error 404", "The page you are looking for does not exist.", "Please check the URL and try again.", "Return to Homepage".
- /about: H1 "Steeped in History. Poised for Growth."; H2 Our Values (People, Service, Excellence, Integrity), Who We Are (statistik), Our Legacy (timeline 1893–2020s), Leadership (6 H3 nama); testimoni nama saja Andrew S.
- /contact: H1 "Contact Us"; formulir "Reach Out to Us" (First Name, Last Name, Email, Phone, Reason for Inquiry, Message, "Send Now") + panel reCAPTCHA; alamat + telepon di body ("55 E. MONROE ST., SUITE 3900, CHICAGO, ILLINOIS 60603", "(312) 346-8600"); tanpa email.
- /careers: H1 "We Create Value by Delivering Exceptional Service"; tombol "View Current Opportunities"; H2 Testimonials (4 kartu video berlabel + H3 Get To Know: Kelli Stuart, Courtney Rosen, Martha Gaitan-Manning, Kevin Cooky) + statistik 4,600+, $1.4 Billion, $500 Million; H2 Our Core Values (People, Service, Excellence, Integrity); H2 Benefits (Health & Wellness, Financial Resources, Work-Life Balance); H2 Community (H4 Engagement Beyond Giving, Community-Centric Culture); H2 "We are building, furthering, and managing the communities of tomorrow.", "Join Our Team!".

## Aturan build
- Navy #00263E/#004067, teal #3A99AE, emas #FFCB50; font caecilia (judul) + gilroy. Header tidak fixed. Tanpa gambar, tanpa video, tanpa inline script.
- Tidak ada harga. Testimoni hanya nama + panel "quote text not verified".
- Tautan footer "LinekdIn" ditulis persis seperti aslinya.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Header TIDAK fixed (teramati di browser; tidak ada aturan position untuk header di CSS) | tidak berlaku (header tidak fixed, terverifikasi di browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 2 | Transisi umum .4s (129× di CSS, terverifikasi) | 0,4 detik (transition: .4s) | ease (default CSS, tidak tertulis eksplisit di shorthand) | Terverifikasi |
| 3 | Animasi lingkaran SVG (circle-animation 1.4s/1.8s/2s, delay .4s, linear, forwards; terverifikasi di CSS) | 1,4–2 detik (delay 0,4 detik) | linear | Terverifikasi |
| 4 | Spinner preloader Swiper (swiper-preloader-spin 1s steps(12, end) infinite; terverifikasi di CSS) | 1 detik (animation: swiper-preloader-spin 1s steps(12, end) infinite) | steps(12, end) | Terverifikasi |
| 5 | Fade opacity .4s, delay .1s, ease (terverifikasi di CSS) | 0,4 detik (delay 0,1 detik) | ease | Terverifikasi |
| 6 | Transisi warna/latar .3s ease (terverifikasi di CSS) | 0,3 detik (transition: color .3s ease, background-color .3s ease) | ease | Terverifikasi |
| 7 | Carousel "Our Expertise" (manual Previous/Next, counter 01/04; tidak auto-advance, teramati di browser) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | Loader/splash (tidak ada loader — halaman langsung ter-render, terverifikasi di browser) | tidak berlaku (tidak ada loader, terverifikasi di browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 9 | 0 `<video>` di HTML mentah (hero Vimeo via iframe, terverifikasi) | tidak berlaku (0 elemen <video> di HTML mentah, terverifikasi) | tidak berlaku (tidak ada elemen video) | Terverifikasi |
| 10 | prefers-reduced-motion di CSS (TIDAK ADA — 0 penyebutan, terverifikasi) | tidak berlaku (tidak ada aturan prefers-reduced-motion di CSS, terverifikasi) | tidak berlaku (tidak ada animasi yang diredam) | Terverifikasi |

§8A counts: V=9, B=1, X=0. Filled: 18/20.

## §12 Perbedaan dan catatan
- Raw vs browser: H1 mentah 1 ("We are the Name You Trust") = listing browser; 0 `<video>` di HTML mentah (hero adalah iframe Vimeo); 2 iframe di HTML mentah (Vimeo + reCAPTCHA) vs 1 per halaman di listing browser.
- Terminal: position:fixed ×5 di CSS adalah overlay video/modal, BUKAN header.
