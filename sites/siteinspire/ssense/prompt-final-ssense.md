# Prompt Final — Lumen Craft 364 (#940, SiteInspire)

Replikakan situs Lumen Craft 364 (https://lumencraft364.example) sebagai situs statis 6 halaman: index.html, pricing.html, about.html, blog.html, contact.html, careers.html, plus style.css dan script.js. Judul tab homepage: "Luxury fashion & independent designers | Lumen Craft 364".

## Halaman utama
- Top banner: "Free shipping on Sale orders over 100 US dollars until November 29, 2026, 11:59 PM EST." (literal situs "$100 USD" ditulis deskriptif) + tautan "Details".
- Header: kiri MENSWEAR, WOMENSWEAR, EVERYTHING ELSE, SALE, SEARCH; tengah "Lumen Craft 364"; kanan ENGLISH, LOGIN, WISHLIST, BAG (0).
- H1 "Lumen Craft 364 – Luxury fashion & independent designers".
- Hero links (H4): "SHOP MENSWEAR", "SHOP WOMENSWEAR".
- Editorial (H4, urutan persis — lihat spesifikasi): "Fashion THE TABI DIEHARDS OF SEOUL", "Culture RUBY JUSTICE THELOT KNOWS HOW WE CAN BUILD A BETTER RELATIONSHIP WITH OUR PHONES", "RECENT CORRIDOS KETAMINA ARE MAKING FOLK MUSIC FOR A NEW GENERATION", "RECENT THE SEASON’S MOST STYLISH NEW DOWN JACKETS", "RECENT THE RISE OF ANTI-SURVEILLANCE CLOTHING", "Featured ABRA", "Featured AUGUST BARRON", dua H4 structure-only tanpa teks terlihat, "18 EMERGING DESIGNERS WHO ARE SHAPING THE FUTURE OF FASHION", "HOW UMRU JOINED THE GAME", "WHAT’S CRACKING", "LISA BARLOW GETS HER BAGS", "THE SPENCER SINGER METHOD FOR STYLING FAMOUS PEOPLE", "WILLY CHAVARRIA BRINGS CHICANO PRIDE TO PARIS", "DARA ALLEN: AVANT-GARDE FASHION’S GIRL NEXT DOOR", "FASHION 101", "THE A–Z GUIDE TO MAISON MARGIELA" (en-dash), "THE A–Z GUIDE TO VIVIENNE WESTWOOD" (en-dash), "THE A-Z GUIDE TO STONE ISLAND" (hyphen), "THE A-Z GUIDE TO YOHJI YAMAMOTO" (hyphen), "Featured LU'U DAN" DUA KALI.
- H1 kedua: "LOOKSMAXXING AND THE QUANTIFICATION OF CULTURE" + H2 "When did everything become math?".
- H4 lanjutan: "RECENT INSIDE Lumen Craft 364’S STEAMY SALON DE REFUSÉS PARIS POP-UP", "RECENT STAN SQUIREWELL BUILDS A HOUSE", "RECENT JEANS OF THE SEASON".
- TIDAK ADA H3 di homepage. TIDAK ADA daftar produk/harga. TIDAK ADA cookie banner, testimoni, atau kontak footer.
- Gambar homepage tidak pernah decode (0 decoded, 2–9 pending per viewport, placeholder abu-abu, termasuk setelah reload) — bangun area gambar sebagai panel berlabel dengan catatan pending persisten.
- Footer: CUSTOMER CARE, LOCATION, EDITORIAL ARCHIVE, CAREERS, COUNTRY/REGION: UNITED STATES, EMAIL SIGNUP, AFFILIATES, SITEMAP, facebook, instagram, x, tiktok, "© 2026 lumencraft364.example", Terms & Conditions, Privacy Policy, Cookies, Accessibility.

## Sub-halaman
- Kelima sub-halaman adalah 404 live yang identik: H1 "Sorry, we couldn't find the page you were looking for.", intro "Shop select brands in the links below:", dua kolom "MEN'S LATEST ARRIVALS →" dan "WOMEN'S LATEST ARRIVALS →" yang masing-masing mencantumkan 24 brand yang sama (Acne Studios, adidas Originals, 1017 ALYX 9SM, Balenciaga, Calvin Klein 205W39NYC, Comme des Garçons Homme Plus, Craig Green, Gosha Rubchinskiy, Gucci, Haider Ackermann, Helmut Lang, JW Anderson, Jil Sander, LOEWE, Maison Margiela, Nike, Off-White, Prada, Raf Simons, Rick Owens, sacai, Saint Laurent, Thom Browne, VETEMENTS).

## Aturan build
- 0 elemen <video>, 0 elemen <img>, 0 inline <script> — video dan gambar sebagai panel berlabel; script eksternal saja.
- JANGAN pernah membuat <h1> di halaman yang tidak ada H1 live-nya — semua halaman Lumen Craft 364 punya H1 (homepage 2, /pricing 1, /about 1, /blog 1, /contact 1, /careers 1).
- JANGAN invent testimoni, produk, harga, atau teks apa pun — hanya yang tercatat di observasi. Tidak ada testimoni di situs ini.
- TIDAK ADA token "USD" di HTML/CSS/JS — banner "$100 USD" ditulis deskriptif "100 US dollars".

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://lumencraft364.example — dicek terminal 28 Nov 2026, HTTP 403 (Cloudflare "Just a moment...") pada percobaan pertama (3.653 byte) dan retry (5.500 byte).
- Font: tidak tercatat (terminal diblokir).
- Durasi & easing: tidak tercatat (tidak ada CSS yang bisa diambil).
- Raw HTML: BELUM TERAMATI — terminal diblokir (Cloudflare 403, 2 percobaan), tanpa bypass.
- Yang BELUM TERAMATI: semua nilai CSS terukur (durasi, easing, font, warna token, layout) — §8A dari observasi browser.

### §8A DURASI & EASING (ANIMASI TERUKUR)

| No | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | Gambar homepage tidak pernah decode (0 decoded, 2–9 pending di setiap viewport, termasuk setelah reload) | gambar tidak pernah decode (terverifikasi) | tidak tercatat | Terverifikasi |
| 2 | 0 video di semua halaman (browser) | 0 video di semua halaman (teramati) | tidak tercatat | Terverifikasi |
| 3 | 0 iframe di semua halaman (browser) | 0 iframe di semua halaman (teramati) | tidak tercatat | Terverifikasi |
| 4 | 0 gambar decoded di halaman 404 | 0 gambar decoded (teramati) | tidak tercatat | Terverifikasi |
| 5 | Tidak ada gerakan/animasi teramati | tidak ada gerakan teramati (terverifikasi) | tidak tercatat | Terverifikasi |
| 6 | Terminal diblokir (Cloudflare 403) | terminal diblokir | tidak tercatat | BELUM TERAMATI |
| 7 | Tidak ada cookie banner | tidak tercatat (tidak ada cookie banner) | tidak tercatat | Terverifikasi |
| 8 | Reload mempertahankan posisi scroll footer | tidak tercatat (posisi scroll setelah reload, bukan fakta timing) | tidak tercatat | Terverifikasi |
| 9 | Area gambar placeholder abu-abu di homepage | tidak tercatat (placeholder, bukan fakta timing) | tidak tercatat | Terverifikasi |
| 10 | H1 kedua "LOOKSMAXXING…" di tengah homepage | tidak tercatat (jumlah/posisi H1 bukan fakta timing) | tidak tercatat | Terverifikasi |

§8A counts: 10 baris (9V/1B/0X); sel Durasi/Easing terisi: 3/20.
