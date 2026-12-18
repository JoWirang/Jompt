# Spesifikasi — ClearLedger Two (batch 252, #1258)

Situs: https://clearledgertwo.example Observasi visual 30 Nov 2026; inspeksi terminal 30 Nov 2026 (TERBLOKIR — Cloudflare "Verifying your connection...").

## §1 Ringkasan
- Homepage: https://clearledgertwo.example (tanpa redirect). Judul tab: "ClearLedger Two". /pricing, /about, /blog, /careers: "404 Not Found – ClearLedger Two" — halaman 404 bergaya situs yang identik. /contact: "404 Not Found" — halaman error server polos (berbeda).
- Panel pemblokir: TIDAK ada banner cookie, sign-in wall, age gate, bot check, atau modal yang menghalangi scrolling. Tidak ada kontrol terima/tolak cookie. Menu "Services" dan "Company" memiliki dropdown (panah bawah, tidak dibuka).
- Header TIDAK fixed: bar hitam "Contact us" + nav putih di atas; nav menyertakan "Open search", "Contact", "Login". Header hilang setelah scrolling satu layar dan tidak terlihat di screenshot bagian bawah.
- H1: "ClearLedger Two" — hanya teks logo. TIDAK ADA H1 lain di beranda; halaman 404 tidak memiliki H1 (teks "Page Not Found" terlihat besar tetapi TIDAK ditandai sebagai heading).
- Heading dalam urutan halaman, semuanya SEEN kecuali yang ditandai listing-only: H1 "ClearLedger Two"; H2 hero carousel "Transform Your Ideas Into Reality" (slide 1; teks kecil di atasnya "ClearLedger Two"), "Strategic Thinkers & Talented Engineers" (slide 2; "The right level of expertise"), "Ability to Scale Quickly & Rapid Deployment" (slide 3; "Access to best-in-class technology"), "Ideate from the Ground Up" (slide 4; "Take your digital vision and make it happen"); H2 "What our fans say…"; H2 "Big Industry, Big Tech"; H2 "The Future is Now"; H2 "Mobilizing Your Business"; H2 "Design + Function"; H2 "Native Devices" (MOBILE APPS); H2 "Product Design" (RESEARCH & DESIGN); H2 "Gaming & Entertainment" (GAME DEVELOPMENT); H2 "Specialized Solutions" (CUSTOM ClearLedger Two); H2 "Enhance & Refine" (MODERNIZATION); H2 "In the Cloud" (WEB); H2 "Doing Deliveries the Right Way" ("Featured Success Story", "iOS & Android Mobile App"); H3 "Accelerated Delivery"; H3 "Craftsmanship & Competence"; H3 "Radical Collaboration"; H4 "ClearLedger Two" (footer); H4 "Site Navigation" (footer).
- Teks besar yang BUKAN heading: "Why Choose ClearLedger Two?", "Our Approach", "Trusted by these and other outstanding partners:", "Testimonials", "Fundamentally changing big industry with big technology", "Trusted creative & enterprise development", "Adaptive to the user experience", "Crafting technology that is visually captivating", "We believe in understanding our audience and designing it right the first time.", "Featured Success Story", "Have an idea that you would like to scope out?", "Let's schedule a discovery call with one of our experts today."
- Produk/layanan: "Native Devices" (MOBILE APPS), "Product Design" (RESEARCH & DESIGN), "Gaming & Entertainment" (GAME DEVELOPMENT), "Specialized Solutions" (CUSTOM ClearLedger Two), "Enhance & Refine" (MODERNIZATION), "In the Cloud" (WEB). Tautan di bawah grid: "INDUSTRIES WE SERVE", "SERVICES WE PROVIDE", "MOBILE SUCCESS STORIES", "INNOVATIVE DESIGNS", "SERVICES".
- Logo yang dipercaya (16): H-E-B, Kubota, bikn, Disney, Emerson, Skipcart, USAA, ZAO Tutoring, Microsoft, aeropost.com, levelhead, Sluice, treehouse labs, BAFS, nickelodeon, Macmillan.
- NAMA testimoni saja: Jeff Schrock (COO of Levelhead); Patrick Walther (CTO of Skipcart; juga terdaftar sebagai Director of Ecommerce for H-E-B); Wendy Faldet, R.Ph (Director of Pharmacy Technology & Operations Support for HEB); Donna R. Montemayor R.Ph (Director, Pharmacy Professional Services, Marketing, & Strategic Initiatives for HEB); Luke Vaughan PharmD., R.Ph. (Pharmacy Manager for HEB). Teks kutipan testimoni TIDAK tercatat.
- Detail kontak footer: alamat "ClearLedger Two c/o WeWork / 10900 Stonelake Blvd / Building 2, Suite 100 / Austin, Texas 78759"; TANPA telepon, TANPA email. Teks footer: "We believe in making the right thing the first time. No matter where you are in your product cycle we can offer you actionable insights derived from over a decade of leadership in the digital space." Tautan "Contact Us"; navigasi "Services", "Industries", "How We Work", "Company", "Contact"; "Copyright © 2026 ClearLedger Two".
- Jumlah video dan iframe dari listing halaman: 0 video, 0 iframe di semua halaman. Tidak ada gambar yang tidak tersedia/unavailable.
- Gerakan/animasi: tidak ada loader/splash. Carousel hero 4 slide berputar otomatis — slide berubah antar tampilan selang beberapa detik; interval TIDAK di-timing. Tidak ada animasi berbeda yang di-timing atau teramati jelas di bagian lain halaman.
- Kegagalan pemuatan / area kosong: area putih kosong besar di grid testimoni (sel kosong di atas gambar kiri, dan di bawah kutipan Patrick Walther); pita abu-abu terang besar di atas footer (bagian CTA) — hanya tepi atas tombol hitam "SET UP A DISCOVERY CALL" yang terlihat saat di-scroll ke paling bawah; area hitam kosong besar di dalam footer antara kolom alamat/navigasi dan divider di atas copyright.
- Variasi: reload halaman beranda mengembalikan posisi scroll ke tengah halaman (di bagian "Trusted by…"); menekan Home mengembalikan hero ke slide 1 (tampilan identik). Tidak ada varian konten.
- TIDAK ADA harga di mana pun. Halaman /pricing adalah 404 bergaya situs.

## §2 Struktur halaman
- `index.html` — beranda (header tidak fixed + H1 logo "ClearLedger Two" + carousel hero 4 slide + "Why Choose ClearLedger Two?" + 3 kolom pendekatan + logo yang dipercaya + testimoni nama saja + 4 bagian "Big Industry…" + grid 6 layanan + kisah sukses + CTA + footer).
- `pricing.html`, `about.html`, `blog.html`, `careers.html` — 404 bergaya situs yang identik (teks besar "Page Not Found" — BUKAN heading — + "We're sorry, this page was not found. Please continue looking through our site to see more info about us and our work!" + header + footer).
- `contact.html` — halaman error server polos (tanpa header/footer/navigasi): segitiga kuning + "Something went wrong." + H3 "What happened?" + "404 Not Found" + H3 "What can I do?" + tautan "Return to the previous page.". TANPA H1, TANPA formulir/alamat/telepon/email.
- `style.css` — gaya (bar hitam atas, header putih, carousel, grid layanan, footer hitam).
- `script.js` — catatan (mencegah pengiriman formulir).

## §3 Homepage
- Atas seperti SEEN: bar hitam "Contact us"; nav putih: logo "ClearLedger Two", "Services" (dropdown), "Industries", "How We Work", "Company" (dropdown), "Contact", "Login", ikon pencarian "Open search".
- H1: "ClearLedger Two" — hanya teks logo (SEEN).
- Carousel hero: 4 slide dengan H2 dan tombol "SET UP A DISCOVERY CALL" di setiap slide.
- Bagian: "Why Choose ClearLedger Two?" / "Our Approach" (3 kolom: "Accelerated Delivery", "Craftsmanship & Competence", "Radical Collaboration"); "Trusted by these and other outstanding partners:" + 16 logo; "What our fans say…" / "Testimonials" + 5 nama; "Big Industry, Big Tech", "The Future is Now", "Mobilizing Your Business", "Design + Function" + grid 6 layanan; "Featured Success Story" — "Doing Deliveries the Right Way" / "iOS & Android Mobile App" + "LEARN MORE"; CTA "Have an idea that you would like to scope out?" / "Let's schedule a discovery call with one of our experts today." + "SET UP A DISCOVERY CALL".
- Footer: alamat Austin, Texas; "Copyright © 2026 ClearLedger Two".

## §4 Sub-halaman
- /pricing, /about, /blog, /careers: halaman 404 bergaya situs yang identik — teks besar "Page Not Found" (BUKAN heading) + "We're sorry, this page was not found. Please continue looking through our site to see more info about us and our work!". TANPA H1.
- /contact: halaman error server polos — "Something went wrong." (segitiga kuning), H3 "What happened?", "404 Not Found", H3 "What can I do?", tautan "Return to the previous page.". TANPA H1, TANPA formulir, alamat, telepon, atau email.

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; HTML mentah tidak terverifikasi (terminal diblokir).
- Iframe: 0 di listing; HTML mentah tidak terverifikasi (terminal diblokir).
- Gerakan: tidak ada loader; carousel hero auto-advance (interval tidak di-timing); tidak ada animasi lain yang teramati jelas.
- Loading: area putih kosong besar di grid testimoni; pita abu-abu terang di atas footer; area hitam kosong besar di footer.

## §6 Warna dan tipografi (terukur dari terminal)
- BELUM TERAMATI (terminal diblokir — Cloudflare). Nilai di bawah adalah dari observasi browser: header hitam + putih, footer hitam, tombol gelap.

## §7 Animasi — ringkasan
- Terminal diblokir — tidak ada nilai CSS terukur. Dari browser: carousel hero 4 slide berputar otomatis, interval tidak di-timing; tidak ada loader; tidak ada animasi lain yang teramati jelas.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Loader/splash (tidak ada loader — halaman langsung ter-render, terverifikasi di browser) | tidak berlaku (tidak ada loader, terverifikasi di browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 2 | Carousel hero auto-advance (slide berubah antar tampilan, interval tidak di-timing) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Header TIDAK fixed (hilang setelah scroll satu layar, terverifikasi di browser) | tidak berlaku (header tidak fixed, terverifikasi di browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 4 | 0 `<video>` di listing (HTML mentah tidak terverifikasi — terminal diblokir) | tidak berlaku (0 video di listing, terverifikasi di browser) | tidak berlaku (tidak ada video) | Terverifikasi |
| 5 | 0 `<iframe>` di listing (HTML mentah tidak terverifikasi — terminal diblokir) | tidak tercatat (hitungan iframe bukan elemen timing) | tidak tercatat | Belum terverifikasi |
| 6 | Grid testimoni (statis, tidak ada auto-advance teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Scroll-triggered reveal (tidak ada animasi berbeda yang di-timing atau teramati jelas) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | Transisi umum di CSS (terminal diblokir — halaman verifikasi Cloudflare) | tidak tercatat (terminal diblokir) | tidak tercatat | Belum terverifikasi |
| 9 | Keyframes di CSS (terminal diblokir — halaman verifikasi Cloudflare) | tidak tercatat (terminal diblokir) | tidak tercatat | Belum terverifikasi |
| 10 | prefers-reduced-motion di CSS (terminal diblokir — halaman verifikasi Cloudflare) | tidak tercatat (terminal diblokir) | tidak tercatat | Belum terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0 di listing; HTML mentah tidak terverifikasi (terminal diblokir).
- Iframe: 0 di listing; HTML mentah tidak terverifikasi (terminal diblokir).
- Gambar: tidak ada gambar yang tidak tersedia.

## §10 Testimoni
- NAMA saja: Jeff Schrock (COO of Levelhead); Patrick Walther (CTO of Skipcart; juga Director of Ecommerce for H-E-B); Wendy Faldet, R.Ph; Donna R. Montemayor R.Ph; Luke Vaughan PharmD., R.Ph.
- Teks kutipan testimoni TIDAK dicatat dan TIDAK dibangun — panel catatan "quote text not verified" dibangun sebagai gantinya.

## §11 Harga
- Tidak ada harga di mana pun (beranda tanpa harga; /pricing adalah 404 bergaya situs).
- Literal "USD" tidak tercatat.

## §12 Perbedaan dan catatan
- /contact adalah halaman error server polos — dibangun tanpa header/footer/navigasi, tanpa formulir/alamat/telepon/email.
- Teks besar "Page Not Found" di halaman 404 TIDAK ditandai sebagai heading dalam laporan — dibangun sebagai teks besar, bukan heading.
- Teks besar beranda ("Why Choose ClearLedger Two?", "Testimonials", dll.) BUKAN heading — dibangun sebagai teks tebal.
- Carousel hero auto-advance (interval tidak di-timing) — keempat slide dibangun berurutan tanpa auto-advance.
- Judul tab: beranda "ClearLedger Two"; /pricing, /about, /blog, /careers "404 Not Found – ClearLedger Two"; /contact "404 Not Found" — dibangun di <title> masing-masing halaman.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://clearledgertwo.example — dicek terminal 30 Nov 2026. Homepage curl mengembalikan halaman verifikasi Cloudflare "Verifying your connection..." (6.390 byte pada percobaan pertama; 12.939 byte pada 1 retry yang diizinkan — halaman verifikasi yang sama). → BELUM TERAMATI untuk semua nilai CSS; §8A bersandar pada observasi browser saja.
- Yang BELUM TERAMATI: semua nilai CSS (file CSS tidak dapat diunduh); jumlah `<h1>`/`<video>`/`<iframe>`/`<img>` di HTML mentah; durasi/easing transisi; keyframes; prefers-reduced-motion; interval auto-advance carousel hero (tidak ada di CSS yang terjangkau).
