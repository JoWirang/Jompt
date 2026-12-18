# Spesifikasi — Solstice Works 47 (#925, SiteInspire)

- Situs: Solstice Works 47 — https://solsticeworks47.example
- Redirect: homepage https://solsticeworks47.example → https://solsticeworks47.example (setelah scroll pertama: https://solsticeworks47.example); /pricing tanpa redirect (404); /about → https://solsticeworks47.example /blog → https://solsticeworks47.example /contact → https://solsticeworks47.example (halaman FAQ yang sama seperti /about); /careers → https://solsticeworks47.example
- Judul tab: semua halaman "Solstice Works 47® Official Site" (homepage); /pricing "404 - Page not found | Solstice Works 47"; /about "FAQ | Solstice Works 47"; /blog "Journal | Solstice Works 47"; /contact "FAQ | Solstice Works 47"; /careers "Careers | Solstice Works 47"
- H1 per halaman: homepage 1, /pricing 0, /about 1, /blog 1, /contact 1, /careers 0
- Video per halaman (browser): semua 0
- Iframe per halaman (browser): semua 0
- Gambar per halaman (browser): homepage — hero pending (1904 × 1385) saat load pertama, lalu 1, 3, 2, 4 pending di tampilan berikutnya; setelah reload 8 decoded, 0 pending di atas dan 5 decoded, 0 pending di tampilan footer; /pricing tidak tercatat; /about dan /contact 0 decoded, 0 pending; /blog 0 decoded, 4 pending di atas; /careers 1 decoded, 1 pending

## Inspeksi terminal
Homepage curl 111.809 byte (Gatsby); CSS 2 file, total 626.599 karakter (1 lokal styles.cfdd68b184fd2b047c9d.css + Typekit apf0wwe.css). Raw HTML: 0 `<video>`, 73 `<img>`, 1 `<h1>` ("Shop New Arrivals" — tanpa tanda kurung siku di mentah; kurung siku "[ ]" pada H1 browser "[ SHOP NEW ARRIVALS ]" adalah hiasan di sekitar teks), 1 `<iframe>` (GTM noscript, `https://solsticeworks47.example`), literal "USD" 0×. Font: acumin-pro / acumin-pro-condensed, big-caslon-fb, bio-sans, copperplate, proxima-nova-wide. Warna tersering: #333, #fff, #dddad0, #000, #b73e25. Breakpoint: max-width 819px / min-width 820px (utama), 1120px, 1135px; container max-width 1728px / 1350px / 1120px. TIDAK ADA @solsticeworks47 dan TIDAK ADA shorthand `animation:` di CSS. Transition tersering: all 0.2 detik ease-in-out (52×), opacity 0.2 detik ease-in-out (40×), all 0.2 detik linear (8×), transform 0.1 detik linear (6×). Easing tersering: ease-in-out (133×), ease-out (26×), cubic-bezier(0,.83,.15,.97) (2×). Header `position:sticky` (11) dan `position:fixed` (18) ada di CSS.

## Halaman utama (index.html)
- Top banner: "Shipping On Us Over $150 & 365-Day Returns". Header: logo "Solstice Works 47", navigasi "MEN", "WOMEN", "MADE IN USA", "THE JOURNAL", search, "OUR STORES", ikon account dan cart.
- Hero: gambar besar dengan alt text "Man leaning against a white fence wearing a flannel shirt and denim jeans" (panel foto). Awalnya TIDAK tampil: area di bawah header putih kosong, dengan "[SHOP NEW ARRIVALS]" samar terlihat di bawah.
- H1: "[ SHOP NEW ARRIVALS ]" (dengan tanda kurung siku seperti tampil).
- H2: tidak ada. H3: tidak ada. Label section (teks biasa/tautan, BUKAN heading): "SHOP BEST SELLERS", "[ SHOP MEN'S NEW ARRIVALS ]", "[ SHOP WOMEN'S NEW ARRIVALS ]", "[ SHOP MADE IN USA ]".
- New arrivals (8 produk, harga $128.00 – $178.00 per produk): "The Herdsman Heavyweight Flannel Shirt"; "The Herdsman Heavyweight Flannel Shirt in Brawn"; "The Herdsman Heavyweight Flannel Shirt in Brawn Check"; "The Herdsman Heavyweight Flannel Shirt in Brawn Plaid"; "The Lumberjack Flannel Shirt"; "The Lumberjack Flannel Shirt in Brown Plaid"; "The Lumberjack Flannel Shirt in Brawn Check"; "The Lumberjack Flannel Shirt in Grey Plaid".
- Best sellers (15 produk; "Slub Cotton Long Sleeve Crew in Vintage Black" $58.00 tampil DUA KALI dengan nama dan harga yang sama — keduanya dibangun): "Slub Cotton Classic Crew Tee" $48.00; "Slub Cotton Long Sleeve Classic Crew Tee" $58.00; "Slub Cotton Tank Top" $38.00; "Slub Cotton Crew Tee in White" $48.00; "Slub Cotton Tee in Moss" $48.00; "Slub Cotton Tank in Moss" $38.00; "Slub Cotton Tee in Vintage Black" $48.00; "Slub Cotton Tank in Vintage Black" $38.00; "Slub Cotton Long Sleeve Crew in White" $58.00; "Slub Cotton Long Sleeve Crew in Vintage Black" $58.00 (×2); "Slub Cotton Tee in Navy" $48.00; "Slub Cotton Crew Tee in Moss" $48.00; "Slub Cotton Crew in Vintage Black" $48.00; "Slub Cotton Long Sleeve Tee in Moss" $58.00; "Slub Cotton Tank in Navy" $38.00.
- Harga ditulis dengan "$" apa adanya (dolar AS; literal "USD" tidak ada di situs — 0× di HTML mentah).
- Pop-up sign-up saat scroll melewati best sellers (TIDAK didismiss): heading "THE FIRST ONE'S ON US", teks "Sign up for 20% off your first order and be the first to hear about all things Solstice Works 47.", field "Email", tombol "No Thanks". Pop-up menutupi tengah viewport dan scroll tampak macet di baris best sellers yang sama selama tiga percobaan scroll berikutnya. Setelah reload yang ditentukan, pop-up tidak terlihat lagi dan scroll ke footer berhasil.
- Footer: heading "COME VISIT US", "ABOUT", "CONNECT", "ACCOUNT", "SIGN UP FOR 20% OFF YOUR FIRST ORDER AND BE THE FIRST TO HEAR ABOUT ALL THINGS Solstice Works 47.", "© Solstice Works 47. ALL RIGHTS RESERVED", "2013 -2026". Tautan: "FIND A STORE", "About Us", "Our Stores", "Solstice Works 47 Knitting Mills", "Careers", "Gift Cards", "Shop Men", "Shop Women", "Markdown", "Contact Us", "Instagram Mens", "Instagram Womens", "Affiliates", "FAQ", "Log-In", "Returns + Exchanges", "Track Package", "Gift Card Balance", tombol "PRIVACY" (collapsed). TIDAK ADA email/alamat/telepon di footer.
- Cookie banner: TIDAK ADA di homepage atau sub-halaman. Satu-satunya kontrol privasi adalah tombol footer "PRIVACY" (collapsed, tidak dibuka).
- Testimonial: TIDAK ADA.
- Gerakan: tidak ada gerakan/animasi yang teramati; satu-satunya perubahan adalah scroll, gambar yang termuat bertahap/sebagian, dan pop-up sign-up yang muncul. Tidak ada durasi yang diukur.
- Homepage adalah deretan produk, tautan banner, dan tautan footer; tidak ada paragraf panjang yang terlihat untuk diringkas.

## Sub-halaman
- /pricing (pricing.html): 404 live. TIDAK ADA heading utama atau intro; area utama putih kosong antara header dan footer. Footer sama seperti homepage. 0 video, 0 iframe.
- /about (about.html): redirect ke /pages/faq. H1: "FAQ". H2, urutan: "ORDERS", "SHIPPING & RETURNS", "RETURNS & EXCHANGES", "GIFT CARDS", "ACCOUNT", "STORES", "QUALITY & GUARANTEES", "PRODUCT CARE", "THE COMPANY". Blok kontak: "hello@solsticeworks47.example", "888-988-5560", "Mon-Fri: 8-5 Pacific", "Sat-Sun: 11-6 Pacific". Lalu "FREQUENTLY ASKED QUESTIONS" dan "Need more help? Contact us below.", field search "Search". Halaman tampil sebagai teks di atas banner gelap tanpa gambar. 0 video, 0 iframe, 0 decoded, 0 pending.
- /blog (blog.html): redirect ke /blogs/journal. H1: "The Journal". Featured: "Solstice Works 47 X SIERRA DESIGNS", intro "After a year of obsessing over the details, we’re proud to introduce Solstice Works 47 x Sierra Designs." Filter: "All", "Collaborations", "Interviews", "Lookbooks", "Stories". Grid pertama: "The Holiday '26 Collection — Hollywood, CA", "The Holiday Collection", "Solstice Works 47 x Anatomica: Part 2 — Paris, France", "The Fall '26 Collection — Sea Ranch, CA", "Solstice Works 47 x Anatomica: Part 1 — Paris, France", "The Fall '26 Collection — The Oregon Coast", "The Fall Collection", "Solstice Works 47 x Ford", "Solstice Works 47 x GORE-TEX", "Behind the Seams: The Solstice Works 47 x GORE-TEX Collection", "The Solstice Works 47 x GORE-TEX Collection — A Closer Look", "Solstice Works 47 x Anatomica", "The Field Collection", "Solstice Works 47 x White's Boots", "Behind the Seams: The Solstice Works 47 x White's Boots Collection", "Behind the Seams: The Field Collection". Tidak ada tahun selain tanggal ’26 di judul, dan tidak ada kategori/tagline terpisah. 0 video, 0 iframe; 0 decoded dan 4 pending di atas — gambar featured besar dan tiga gambar grid putih kosong di screenshot, hanya teks terlihat.
- /contact (contact.html): redirect ke /pages/faq — halaman FAQ yang SAMA seperti /about, dengan H1, H2, dan blok kontak yang sama. 0 video, 0 iframe, 0 decoded, 0 pending.
- /careers (careers.html): live → /pages/careers. TIDAK ADA H1, H2, atau H3 di atas. Banner gelap tanpa teks terlihat di atas copy intro: "We’re looking for scrappy mavericks, detail junkies and all-around pros who are big on dreams and even bigger on results. Sound familiar? Get in touch with us!" Kata "LOADING" juga muncul di area utama, dengan area putih kosong besar di bawah intro. 0 video, 0 iframe; 1 decoded dan 1 pending — gambar interior toko pending dan tidak tampil.

### §8A DURASI & EASING (ANIMASI TERUKUR)

| No | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | Hero image pending saat load pertama, decode setelah reload | tidak tercatat (gambar pending lalu decode; teramati) | tidak tercatat | Terverifikasi |
| 2 | Pop-up sign-up "THE FIRST ONE'S ON US" muncul + scroll terkunci | scroll terkunci oleh pop-up (teramati) | tidak tercatat | Terverifikasi |
| 3 | 0 video di semua halaman (browser) | 0 video di semua halaman (teramati) | tidak tercatat | Terverifikasi |
| 4 | 0 iframe di semua halaman (browser) | 0 iframe di semua halaman (teramati) | tidak tercatat | Terverifikasi |
| 5 | 1 <iframe> di HTML mentah (GTM noscript) | 1 <iframe> di HTML mentah | tidak tercatat | Terverifikasi |
| 6 | 4 gambar pending di /blog (featured + 3 grid) | tidak tercatat (4 gambar pending, teramati sekali) | tidak tercatat | Terverifikasi |
| 7 | Gambar /careers pending (interior toko) + "LOADING" | tidak tercatat (1 gambar pending, teramati sekali) | tidak tercatat | Terverifikasi |
| 8 | Transition tersering (CSS) | 0.2 detik (terukur di CSS) | ease-in-out (terukur di CSS) | Terverifikasi |
| 9 | Tidak ada @solsticeworks47 / animasi di CSS | tidak ada @solsticeworks47 di CSS | tidak tercatat | Terverifikasi |
| 10 | 0 <video> di HTML mentah | 0 <video> di HTML mentah | tidak tercatat | Terverifikasi |

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 6/20.

## §12 — Catatan dan perbedaan mentah-vs-browser
- H1 mentah "Shop New Arrivals" (tanpa kurung siku) vs browser "[ SHOP NEW ARRIVALS ]" — kurung siku adalah hiasan di sekitar teks; build mengikuti browser.
- Raw HTML: 0 `<video>`, 73 `<img>`, 1 `<h1>`, 1 `<iframe>` (GTM noscript) vs browser 0 iframe di semua halaman — iframe mentah adalah noscript GTM yang tidak tampil di tampilan browser.
- Literal "USD" 0× di HTML mentah — harga ditulis dengan "$" apa adanya.
- /pricing 404 tanpa heading; /careers tanpa H1/H2/H3 di atas.
- /about dan /contact adalah halaman FAQ yang sama (/pages/faq).
- "Slub Cotton Long Sleeve Crew in Vintage Black" $58.00 tampil dua kali — keduanya dibangun.
- Gambar pending di beberapa tampilan lalu decode setelah reload — bukan kegagalan persisten.
