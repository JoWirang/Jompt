# Spesifikasi — Lumen Craft 364 (#940, SiteInspire)

- Situs: Lumen Craft 364 — https://lumencraft364.example
- Redirect: homepage https://lumencraft364.example → https://lumencraft364.example kelima sub-halaman tanpa redirect (live 404)
- Judul tab: homepage "Luxury fashion & independent designers | Lumen Craft 364"; kelima sub-halaman "Lumen Craft 364 - Page not found"
- H1 per halaman: homepage 2, /pricing 1, /about 1, /blog 1, /contact 1, /careers 1
- Video per halaman (browser): homepage 0, /pricing 0, /about 0, /blog 0, /contact 0, /careers 0
- Iframe per halaman (browser): homepage 0, /pricing 0, /about 0, /blog 0, /contact 0, /careers 0
- Gambar per halaman (browser): homepage 0 decoded, 2–9 pending per viewport (tidak pernah decode, termasuk setelah reload); /pricing, /about, /blog, /contact, /careers masing-masing 0 decoded, 0 pending

## Inspeksi terminal
Terminal diblokir: curl https://lumencraft364.example mengembalikan HTTP 403 (Cloudflare "Just a moment..."), 3.653 byte pada percobaan pertama dan 5.500 byte pada retry — tanpa bypass. Jumlah mentah BELUM TERAMATI; §8A dari observasi browser.

## Halaman utama (index.html)
- Top banner: "Free shipping on Sale orders over $100 USD until November 29, 2026, 11:59 PM EST." + tautan "Details" — literal situs "$100 USD" ditulis deskriptif "over 100 US dollars" di build; literal hanya di sini + laporan beda.
- Header: kiri "MENSWEAR", "WOMENSWEAR", "EVERYTHING ELSE", "SALE", "SEARCH"; tengah "Lumen Craft 364"; kanan "ENGLISH", "LOGIN", "WISHLIST", "BAG (0)".
- Hero links: "SHOP MENSWEAR" dan "SHOP WOMENSWEAR".
- Homepage dipimpin editorial; TIDAK ADA daftar produk dengan nama produk, harga, atau detail beli. Tidak ada teks paragraf panjang; halaman terdiri dari heading/tautan editorial pendek.
- Heading homepage, urutan persis (31 heading; tanpa H3):
  1. H1 "Lumen Craft 364 – Luxury fashion & independent designers"
  2. H4 "SHOP MENSWEAR"
  3. H4 "SHOP WOMENSWEAR"
  4. H4 "Fashion THE TABI DIEHARDS OF SEOUL"
  5. H4 "Culture RUBY JUSTICE THELOT KNOWS HOW WE CAN BUILD A BETTER RELATIONSHIP WITH OUR PHONES"
  6. H4 "RECENT CORRIDOS KETAMINA ARE MAKING FOLK MUSIC FOR A NEW GENERATION"
  7. H4 "RECENT THE SEASON’S MOST STYLISH NEW DOWN JACKETS"
  8. H4 "RECENT THE RISE OF ANTI-SURVEILLANCE CLOTHING"
  9. H4 "Featured ABRA"
  10. H4 "Featured AUGUST BARRON"
  11. H4 (structure-only, tanpa teks terlihat)
  12. H4 (structure-only, tanpa teks terlihat)
  13. H4 "18 EMERGING DESIGNERS WHO ARE SHAPING THE FUTURE OF FASHION"
  14. H4 "HOW UMRU JOINED THE GAME"
  15. H4 "WHAT’S CRACKING"
  16. H4 "LISA BARLOW GETS HER BAGS"
  17. H4 "THE SPENCER SINGER METHOD FOR STYLING FAMOUS PEOPLE"
  18. H4 "WILLY CHAVARRIA BRINGS CHICANO PRIDE TO PARIS"
  19. H4 "DARA ALLEN: AVANT-GARDE FASHION’S GIRL NEXT DOOR"
  20. H4 "FASHION 101"
  21. H4 "THE A–Z GUIDE TO MAISON MARGIELA" (en-dash)
  22. H4 "THE A–Z GUIDE TO VIVIENNE WESTWOOD" (en-dash)
  23. H4 "THE A-Z GUIDE TO STONE ISLAND" (hyphen)
  24. H4 "THE A-Z GUIDE TO YOHJI YAMAMOTO" (hyphen)
  25. H4 "Featured LU'U DAN"
  26. H4 "Featured LU'U DAN" (entri kedua, identik)
  27. H1 "LOOKSMAXXING AND THE QUANTIFICATION OF CULTURE"
  28. H2 "When did everything become math?"
  29. H4 "RECENT INSIDE Lumen Craft 364’S STEAMY SALON DE REFUSÉS PARIS POP-UP"
  30. H4 "RECENT STAN SQUIREWELL BUILDS A HOUSE"
  31. H4 "RECENT JEANS OF THE SEASON"
- Entri featured: "Featured ABRA", "Featured AUGUST BARRON", "Featured LU'U DAN" (dua kali). Tanpa tahun, kategori di luar label, atau tagline.
- TIDAK ADA harga untuk produk/item featured mana pun di homepage. Satu-satunya angka moneter adalah ambang banner "$100 USD".
- TIDAK ADA cookie banner — hanya tautan footer "Cookies". TIDAK ADA testimoni. TIDAK ADA kontak footer (email, alamat pos, telepon).
- Footer: "CUSTOMER CARE", "LOCATION", "EDITORIAL ARCHIVE", "CAREERS", "COUNTRY/REGION: UNITED STATES", "EMAIL SIGNUP", "AFFILIATES", "SITEMAP", "facebook", "instagram", "x", "tiktok", "© 2026 lumencraft364.example", "Terms & Conditions", "Privacy Policy", "Cookies", "Accessibility".
- Gambar homepage GAGAL dirender secara visual sepanjang observasi: di setiap viewport saat scroll dan setelah reload, browser melaporkan 0 gambar HTML decoded dan 2–9 gambar pending per viewport. Semua area gambar hero dan editorial tampak sebagai placeholder abu-abu/kosong; tidak ada foto atau gambar produk yang terlihat sama sekali. Teks, navigasi, dan footer termuat dan tetap terbaca. Reload (1×) mempertahankan posisi scroll footer dan tidak mengubah ini: tampilan setelah reload lagi-lagi 0 decoded dan 3 pending. Dibangun sebagai panel berlabel dengan catatan pending persisten.
- Gerakan: tidak ada yang teramati. Tidak ada carousel, autoplay, hover, atau gerakan lain; halaman tampak statis selain scroll manual. Durasi tidak diukur.

## Sub-halaman
- /pricing, /about, /blog, /contact, /careers (pricing.html, about.html, blog.html, contact.html, careers.html): kelimanya 404 live yang identik bentuknya, bukan halaman kosong/rusak. Masing-masing menampilkan header dan top banner yang sama seperti homepage, lalu:
  - H1: "Sorry, we couldn't find the page you were looking for."
  - Intro: "Shop select brands in the links below:"
  - Dua kolom "MEN'S LATEST ARRIVALS →" dan "WOMEN'S LATEST ARRIVALS →", masing-masing mencantumkan 24 brand yang sama: Acne Studios, adidas Originals, 1017 ALYX 9SM, Balenciaga, Calvin Klein 205W39NYC, Comme des Garçons Homme Plus, Craig Green, Gosha Rubchinskiy, Gucci, Haider Ackermann, Helmut Lang, JW Anderson, Jil Sander, LOEWE, Maison Margiela, Nike, Off-White, Prada, Raf Simons, Rick Owens, sacai, Saint Laurent, Thom Browne, VETEMENTS.
  - TIDAK ADA heading atau intro copy lain di atas halaman mana pun.
  - Halaman 404 termuat penuh sebagai halaman teks, 0 decoded dan 0 pending, tanpa area kosong/rusak di atas.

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

## §12 Catatan lain
- Literal "USD" di banner atas situs: "Free shipping on Sale orders over $100 USD until November 29, 2026, 11:59 PM EST." — dibangun deskriptif "over 100 US dollars"; literal hanya di sini + laporan beda. TIDAK ADA token "USD" di HTML/CSS/JS build.
- Varian A–Z: "THE A–Z GUIDE TO MAISON MARGIELA" dan "THE A–Z GUIDE TO VIVIENNE WESTWOOD" memakai en-dash; "THE A-Z GUIDE TO STONE ISLAND" dan "THE A-Z GUIDE TO YOHJI YAMAMOTO" memakai hyphen — dibangun persis seperti tercatat.
- "Featured LU'U DAN" muncul DUA kali (identik) — keduanya dibangun.
- Dua H4 structure-only tanpa teks terlihat — dibangun sebagai H4 kosong dengan label aria.
- Gambar homepage tidak pernah decode (pending persisten) — dibangun sebagai panel berlabel dengan catatan.
- Terminal diblokir (Cloudflare 403, 2 percobaan) — jumlah mentah BELUM TERAMATI.
