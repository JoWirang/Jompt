# Prompt Final — ClearLedger Two (batch 252, #1258)

Replika satu situs: ClearLedger Two, https://clearledgertwo.example Bangun 6 halaman HTML statis (index, pricing, about, blog, contact, careers) + style.css + script.js dari spesifikasi di bawah. Semua copy diambil dari laporan observasi visual 30 Nov 2026. Jangan mengarang teks apa pun.

## Struktur
- index.html — beranda: bar hitam "Contact us" + nav putih (logo "ClearLedger Two", "Services" (dropdown), "Industries", "How We Work", "Company" (dropdown), "Contact", "Login", "Open search"), H1 HANYA teks logo "ClearLedger Two", carousel hero 4 slide (H2 "Transform Your Ideas Into Reality" / "Strategic Thinkers & Talented Engineers" / "Ability to Scale Quickly & Rapid Deployment" / "Ideate from the Ground Up", masing-masing dengan "SET UP A DISCOVERY CALL") dibangun berurutan tanpa auto-advance + panel catatan, teks besar "Why Choose ClearLedger Two?" / "Our Approach" + H3 "Accelerated Delivery" / "Craftsmanship & Competence" / "Radical Collaboration", teks besar "Trusted by these and other outstanding partners:" + 16 logo (H-E-B, Kubota, bikn, Disney, Emerson, Skipcart, USAA, ZAO Tutoring, Microsoft, aeropost.com, levelhead, Sluice, treehouse labs, BAFS, nickelodeon, Macmillan), H2 "What our fans say…" + teks besar "Testimonials" + 5 nama testimoni + panel catatan + panel catatan area kosong, H2 "Big Industry, Big Tech" / "The Future is Now" / "Mobilizing Your Business" / "Design + Function" + 6 layanan (H2 "Native Devices" MOBILE APPS, "Product Design" RESEARCH & DESIGN, "Gaming & Entertainment" GAME DEVELOPMENT, "Specialized Solutions" CUSTOM ClearLedger Two, "Enhance & Refine" MODERNIZATION, "In the Cloud" WEB), "Featured Success Story" + H2 "Doing Deliveries the Right Way" + "iOS & Android Mobile App" + "LEARN MORE", CTA "Have an idea that you would like to scope out?" / "Let's schedule a discovery call with one of our experts today." + pita abu-abu + "SET UP A DISCOVERY CALL", footer hitam (H4 "ClearLedger Two" + H4 "Site Navigation", teks footer, alamat Austin Texas, "Contact Us", "Copyright © 2026 ClearLedger Two") + panel catatan area hitam kosong.
- pricing.html, about.html, blog.html, careers.html — 404 bergaya situs yang identik: header + footer + teks besar "Page Not Found" (BUKAN heading) + "We're sorry, this page was not found. Please continue looking through our site to see more info about us and our work!" + panel catatan. TANPA H1.
- contact.html — halaman error server polos: TANPA header/footer/navigasi; segitiga kuning + "Something went wrong." + H3 "What happened?" + "404 Not Found" + H3 "What can I do?" + "Return to the previous page." + panel catatan. TANPA H1, TANPA formulir/alamat/telepon/email.

## Aturan
- JANGAN pernah mengarang teks testimoni/kutipan — hanya nama dan peran yang tercatat; bangun panel catatan "quote text not verified" sebagai gantinya.
- Teks besar beranda ("Why Choose ClearLedger Two?", "Testimonials", dll.) BUKAN heading — bangun sebagai teks tebal, bukan heading.
- Teks besar "Page Not Found" di halaman 404 BUKAN heading — bangun sebagai teks besar, bukan heading.
- H1 beranda HANYA teks logo "ClearLedger Two" — jangan tambah H1 lain.
- Header TIDAK fixed (hilang setelah scroll satu layar).
- Build: 0 `<video>`, 0 `<img>`, 0 inline `<script>` (hanya `<script src="script.js">`).
- Marker `b252-base` tepat 1× di style.css.
- Tidak ada harga di situs ini; tidak ada literal "USD" di build.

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

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://clearledgertwo.example — dicek terminal 30 Nov 2026. Homepage curl mengembalikan halaman verifikasi Cloudflare "Verifying your connection..." (6.390 byte pada percobaan pertama; 12.939 byte pada 1 retry yang diizinkan — halaman verifikasi yang sama). → BELUM TERAMATI untuk semua nilai CSS; §8A bersandar pada observasi browser saja.
- Yang BELUM TERAMATI: semua nilai CSS (file CSS tidak dapat diunduh); jumlah `<h1>`/`<video>`/`<iframe>`/`<img>` di HTML mentah; durasi/easing transisi; keyframes; prefers-reduced-motion; interval auto-advance carousel hero (tidak ada di CSS yang terjangkau).
