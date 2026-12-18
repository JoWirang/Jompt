# Spesifikasi — Beacon Labs Group (batch 254, situs #1268, CSSDA)

- URL: https://beaconlabsgroup.example (tanpa redirect)
- Judul tab: beranda "Property and Financial Services - Beacon Labs Group, Incorporated"; /pricing, /blog "Page not found - Beacon Labs Group, Incorporated" (404); /about "About - Beacon Labs Group, Incorporated"; /contact "Contact Us - Beacon Labs Group, Incorporated"; /careers "Careers - Beacon Labs Group, Incorporated".
- Sumber: laporan inspeksi visual batch 254 (observasi browser 30 Nov 2026) + inspeksi terminal 30 Nov 2026.

## §1 Struktur halaman
- `index.html` — beranda (hero + Our Expertise + Creating Lasting Value + Find a Property + Why Beacon Labs Group? + The Latest + Our Investors + Keep Tabs on Us + footer).
- `pricing.html`, `blog.html` — halaman 404 situs identik (H1 "Page Not Found").
- `about.html` — halaman About nyata (trailing slash).
- `contact.html` — halaman kontak nyata (trailing slash).
- `careers.html` — halaman Careers nyata (trailing slash).

## §2 Header & footer
- Header TIDAK fixed — hilang saat scroll ke bawah di setiap halaman. Navigasi: "What We Do" (dropdown: Our Approach, Investment Management, Property Management, Development, Commercial Finance Group), "Properties", "About" (dropdown: Our Company, Diversity, Equity & Inclusion, Careers, Investors, News & Insights, Contact Us), "Log In" (dropdown: Juniper Square Portal, State Street Portal, Shareholder Portal (New), Shareholder Portal (Old), Commercial Tenant Portal), "Search".
- Footer (semua halaman): "© COPYRIGHT 2026 Beacon Labs Group, INCORPORATED", "BROKER LICENSE NO.: 471.022774", "DESIGNATED MANAGING BROKER: TIMOTHY S. Beacon Labs Group"; tautan Investors, Careers, Contact Us, Facebook, Instagram, "LinekdIn" (dieja persis begitu di situs), YouTube, SITEMAP, ACCESSIBILITY STATEMENT, NON-DISCRIMINATION POLICY, TERMS OF USE, PRIVACY POLICY; badge AMO + ikon Equal Housing / aksesibilitas (hanya di footer, bukan fixed). TIDAK ada alamat pos, telepon, atau email di footer.

## §3 Hero & bagian beranda
- Hero: teks kecil "In Real Estate,", H1 "We are the Name You Trust", teks pendukung yang diawali "For over 130 years, Beacon Labs Group has shaped Chicago's skyline…", tombol "View Our Properties"; video/foto lebar penuh skyline Chicago (video hero Vimeo, diputar/autoplay, tombol Pause terlihat — dibangun sebagai panel berlabel).
- Carousel "Our Expertise" (H2): 01 Investment Management, 02 Property Management, 03 Development (listing-only), 04 Commercial Finance Group (listing-only); kontrol Previous/Next manual + counter 01/04; tidak auto-advance.
- "Creating Lasting Value" (H2): statistik "133 Years", "4,600+", "$500 Million" (nilai akhir saja, tanpa animasi hitung).
- "Find a Property" (H2): "Search by Name or Keyword", "Property Type", "Search".
- "Why Beacon Labs Group?" (H2): Experience, Expertise, Integrity, Legacy.
- "The Latest" (H2): H3 "Investing in What's Next: How Beacon Labs Group Evaluates Chicago Neighborhoods" (SEEN) + H3 "Beacon Labs Group Announces Acquisition of 1,000-Unit Denver Apartment Portfolio" dan "Beacon Labs Group Celebrates Grand Opening of 55+ Community, The Preserve at Woodfield" (listing-only).
- "Our Investors" (H2). Strip newsletter "Keep Tabs on Us" (teks polos, bukan heading).

## §4 Heading (urutan halaman, semua SEEN kecuali yang ditandai)
- Beranda: H1 "We are the Name You Trust"; H2 "Our Expertise"; H3 "Investment Management", "Property Management"; H2 "Creating Lasting Value"; H2 "Find a Property"; H2 "Why Beacon Labs Group?"; H2 "The Latest"; H3 "Investing in What's Next: How Beacon Labs Group Evaluates Chicago Neighborhoods"; H2 "Our Investors". Listing-only: H3 "Development", "Commercial Finance Group", dan 2 H3 berita di atas.
- /about: H1 "Steeped in History. Poised for Growth."; H2 "Our Values", "Who We Are", "Our Legacy", "Leadership"; H3 "Todd Bancroft", "Blas Puzon", "James Hayes", "Christine Ramsey", "William T. Barry", "Julie F. Stevlingson, CPM®".
- /contact: H1 "Contact Us" (tidak ada heading lain yang terlihat).
- /careers: H1 "We Create Value by Delivering Exceptional Service"; H2 "Testimonials", "Our Core Values", "Benefits", "Community", "We are building, furthering, and managing the communities of tomorrow.", "Join Our Team!"; H3 "Get To Know: Kelli Stuart", "Get To Know: Courtney Rosen", "People", "Service", "Excellence", "Integrity"; H4 "Engagement Beyond Giving", "Community-Centric Culture". Listing-only: "Get To Know: Martha Gaitan-Manning", "Get To Know: Kevin Cooky".

## §5 Formulir
- Beranda "Find a Property": Search by Name or Keyword, Property Type, Search.
- /contact "Reach Out to Us": First Name, Last Name, Email, Phone, Reason for Inquiry, Message, "Send Now" + panel iframe reCAPTCHA di bawah formulir. Formulir tidak dikirim.
- Alamat + telepon ada di BODY halaman contact ("55 E. MONROE ST., SUITE 3900, CHICAGO, ILLINOIS 60603", "(312) 346-8600"), BUKAN di footer. Tidak ada email di halaman Kontak.

## §6 Harga
- Tidak ada harga di mana pun. /pricing adalah 404.

## §7 Testimoni
- NAMA saja: /about — Andrew S. ("Andrew S., Eleven Thirty Resident"); /careers — Kelli Stuart, Courtney Rosen (SEEN), Martha Gaitan-Manning, Kevin Cooky (listing-only). Teks kutipan tidak dicatat.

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

## §9 Media
- Video: 1 video hero Vimeo di beranda (diputar/autoplay, tombol Pause terlihat) = 1 iframe. 0 `<video>` di HTML mentah. Iframe: 2 di HTML mentah (Vimeo + reCAPTCHA di /contact).
- Video hero dan kartu video testimoni Careers dibangun sebagai panel berlabel (bukan pemutar video).

## §10 Testimoni
- Nama saja (lihat §7). Teks kutipan tidak diverifikasi.

## §11 Harga
- Tidak ada harga di mana pun.
- Literal "USD" ×0 di HTML mentah.

## §12 Perbedaan dan catatan
- Raw vs browser: H1 mentah 1 ("We are the Name You Trust") = listing browser; 0 `<video>` di HTML mentah (hero adalah iframe Vimeo); 2 iframe di HTML mentah (Vimeo + reCAPTCHA) vs 1 per halaman di listing browser.
- Terminal: homepage 70.027 byte; CSS utama 510.612 karakter (wp-content/themes/draper-kramer-theme/dist/styles/main.css) + 8 blok `<style>` inline 15.644 karakter. Font: "caecilia", "gilroyextrabold", "gilroylight". Warna: #004067, #00263E, #0A355E, #3A99AE, #FFCB50. position:fixed ×5 di CSS adalah overlay video/modal, BUKAN header (tidak ada aturan position untuk header — konsisten dengan observasi browser: header tidak fixed).
- Statistik Careers: 4,600+, $1.4 Billion, $500 Million. Benefits: tab Health & Wellness, Financial Resources, Work-Life Balance. Carousel penghargaan Careers manual (daftar looping).
- /about: "Our Legacy" timeline 1893, 1900s, 1920s, 1960s, 1970s, 1980s, 1990s, 2000s, 2010s, 2020s.
