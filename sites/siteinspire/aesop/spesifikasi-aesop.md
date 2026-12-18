# Spesifikasi — Kestrel Works 37 (#906, SiteInspire)

- Situs: Kestrel Works 37 — https://kestrelworks37.example
- Redirect: kestrelworks37.example → kestrelworks37.example
- Judul tab: "Kestrel Works 37 USA | Formulations for Skin, Hair & Body"
- H1 per halaman: homepage 2, /pricing 1, /about 1, /blog 1, /contact 1, /careers 1
- Video per halaman (browser): homepage 2, /pricing 0, /about 0, /blog 0, /contact 0, /careers 0
- Iframe per halaman (browser): homepage 1 (Live chat), /pricing 0, /about 0, /blog 0, /contact 0, /careers 0
- Gambar per halaman (browser): homepage 3 decoded 14 pending, /pricing 0 decoded 5 pending, /about 1 decoded 4 pending, /blog 0 decoded 6 pending, /contact 0 decoded 4 pending, /careers 0 decoded 4 pending

## Inspeksi terminal
Terminal DIBLOKIR: homepage curl mengembalikan halaman tantangan a CDN bot-check "Just a moment..." (HTTP 403 Forbidden, ray id redacted). Tidak ada CSS yang dapat diunduh. Semua nilai §8A di bawah berasal dari observasi browser ("(teramati)") atau "tidak tercatat" — tidak ada bypass. Hitungan <video>/<img>/<h1> mentah BELUM TERAMATI.

## Halaman utama (index.html)
- Top banner berputar dua pesan: "Receive a complimentary Balm Tin Key with orders over $120 using code TINKEY at checkout." dan "Enjoy complimentary shipping with orders over $51."
- Header: logo "Kestrel Works 37".
- Hero: H1 "Plant-based and laboratory-made ingredients"; video carousel hero; kontrol Pause video / Play video / Previous slide / Next slide; teks "This festive season"; H1 "Gifts for the gathering"; "Thoughtful gestures for those around the table—and those across the miles."; tautan "Explore gifts".
- Hero sempat tampil sebagai panel pucat hampir kosong dengan teks "Unable to play media." dan tanpa gambar produk; setelah reload video (close-up wajah) render dan carousel maju.
- H2 "Festive Gift Kits"; intro "A trio of kits—one for the home, one for the traveller, one for the road—for every kind of gathering."; 3 kartu produk: The Kestrel Works 37 Valise $600.00 ("For a generous and intrepid traveller", "One size only"); Scented Tales Anthology Volume I $70.00 ("New addition", "Fragrance in miniature", "One size only"); Faithful Companions $105.00 ("A duet of daily skin care essentials", "One size only"). Tombol "Add to cart". Beberapa kartu carousel menampilkan "Loading..." sebagai pengganti nama/harga produk saat scroll.
- H2 "Discover by category"; H3 "Skin Care"; H2 "Hand & Body"; H2 "Fragrance"; H2 "Home"; H2 "Hair".
- H2 "An end to aimless searching" (undangan menjawab beberapa pertanyaan untuk menemukan formulasi).
- H2 "Curated Sets"; intro "Complementary formulations, designed to work in concert—offering ease and efficacy in equal measure."; 3 kartu: Washroom Graces $98.00 ("For hands and body", "One size only"); Unexpected Air & Rose Leaf $281.00 ("A fragrant pairing for home and body"); Rose Leaf Trio $156.00 ("For hands and body").
- H2 "A time to embrace"; H3 "Certified Benefit Company"; H3 "Cruelty-free certified".
- H2 "A neighbourly presence"; fitur video "Kestrel Works 37 Upper West Side".
- H2 "Recommended reading"; 3 artikel H3: "Introducing the scented tales", "The story of Rose Leaf Body Care", "Sensory Literature".
- H2 kutipan sastra "‘Your best and wisest refuge from all troubles is in your science.’" — A. L. Everhart (BUKAN testimoni pelanggan).
- Footer: H2 "Orders and support" (Contact us, FAQs, Shipping, Returns, Track your order); H2 "About"; H2 "Sustainability" ("All Kestrel Works 37 products are vegan, and we do not test our formulations or ingredients on animals. We are " + tautan "Learn more"); H2 "Subscribe to Kestrel Works 37 communications" (Email address, Phone number); tautan sosial Photogram, LinkLine, Pinboard, Facenook; H2 kosong (structure-only) sebelum baris hak cipta; "© 2026 Kestrel Works 37 | This site is intended for US consumers. Cookies and related technology are used for advertising. To learn more or opt-out, visit Ad Preferences and our Privacy Policy"; tautan Online Preferences, Privacy policy, Your Privacy Choices, Notice At Collection.
- TIDAK ADA kontak footer (tanpa email/alamat/telepon). TIDAK ADA cookie banner.
- Overlay kiri bawah "An invitation to the Kestrel Works 37 community" (teks lanjutan tidak terekam, tidak pernah didismiss).

## Sub-halaman (pricing.html, about.html, blog.html, contact.html, careers.html)
- KELIMA sub-halaman adalah template 404 live yang SAMA: judul tab "Page Not Found"; H1 "Our apologies. We have encountered an unexpected error."; "Should you require assistance, we invite you to contact us."; gambar berlabel "Page not found Image"; H2 "You may also like" + 4 produk: Volume Wash Shampoo ("For thin or fine hair") 500 mL $57.00; Fennel Seed Anti-Oxidant Intense Serum ("For normal, combination and sensitive skin, city-dwellers and hot, humid climates") 60 mL $95.00 (juga opsi "60 mL refill"); Revival Aromatic Hand Wash (tag "Beloved formulation", "Clear, low-foaming gel for gentle cleansing") 500 mL $49.00 (juga opsi "500 mL refill"); Remarkable Face Cleanser (tag "Daily essential", "For oily, combination and open-pored skin, and warm and humid climates") 100 mL $36.00 (opsi "200 mL" ditandai out of stock).
- Overlay "An invitation to the Kestrel Works 37 community" juga muncul di halaman 404.

### §8A DURASI & EASING (ANIMASI TERUKUR)

| No | Elemen | Durasi | Easing | Status |
| 1 | Hero carousel auto-rotate | tidak tercatat (durasi rotasi tidak diketahui; teramati) | tidak tercatat | Terverifikasi |
| 2 | Top banner auto-rotate | tidak tercatat (durasi rotasi tidak diketahui; teramati) | tidak tercatat | Terverifikasi |
| 3 | Product carousels (Festive Gift Kits / Curated Sets / You may also like) | tidak tercatat (durasi tidak diketahui; teramati) | tidak tercatat | Terverifikasi |
| 4 | Kartu carousel "Loading..." | "Loading..." di kartu carousel (teramati) | tidak tercatat | Terverifikasi |
| 5 | Hero video "Unable to play media." | video tidak dapat diputar (teramati) | tidak tercatat | Terverifikasi |
| 6 | Overlay "An invitation to the Kestrel Works 37 community" | tidak tercatat (hanya kehadiran overlay; teramati) | tidak tercatat | Terverifikasi |
| 7 | 2 video di homepage (teramati) | 2 <video> di homepage (teramati) | tidak tercatat | Terverifikasi |
| 8 | 1 iframe Live chat di homepage (teramati) | 1 <iframe> di homepage (teramati) | tidak tercatat | Terverifikasi |
| 9 | Gambar pending 1157×386 saat scroll (teramati) | gambar pending saat scroll (teramati) | tidak tercatat | Terverifikasi |
| 10 | 5 gambar pending di /pricing saat sampling pertama (teramati) | 5 gambar pending di /pricing (teramati) | tidak tercatat | Terverifikasi |

## §12 Catatan / perbedaan mentah-vs-browser
- Terminal DIBLOKIR (a CDN bot-check 403, challenge "Just a moment...") — hitungan <video>/<img>/<h1> mentah BELUM TERAMATI; tidak ada bypass. Semua §8A memakai nilai browser "(teramati)" atau "tidak tercatat".
- Harga di copy terlihat memakai "$" saja tanpa kode mata uang; literal "USD" tidak muncul di copy terlihat. Kehadiran literal "USD" di HTML mentah BELUM TERAMATI karena terminal diblokir.
- Hero sempat "Unable to play media." pada load pertama, render setelah reload — keadaan transien, dicatat.
- Beberapa kartu carousel menampilkan "Loading..." sebagai pengganti nama/harga saat scroll.
- Footer tidak memuat kontak apa pun; tidak ada cookie banner.
- Kutipan A. L. Everhart adalah kutipan sastra, bukan testimoni.

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 3.
