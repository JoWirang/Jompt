# Spesifikasi — Bramble Labs 711 (#927, SiteInspire)

- Situs: Bramble Labs 711 — bramblelabs711.example
- Redirect: homepage bramblelabs711.example → bramblelabs711.example /pricing → bramblelabs711.example /about → bramblelabs711.example (sama); /blog → bramblelabs711.example /contact → bramblelabs711.example (homepage); /careers → bramblelabs711.example (sama)
- Judul tab: homepage dan /contact "Bramble Labs 711 | Modern American Sportswear"; /pricing, /about, /careers "New Arrivals for Men | Bramble Labs 711"; /blog "Bramble Labs 711 NY – Bramble Labs 711"
- H1 per halaman: homepage 1, /pricing 1, /about 1, /blog 1, /contact 1, /careers 1
- Video per halaman (browser): semua 0
- Iframe per halaman (browser): semua 0
- Gambar per halaman (browser): homepage 9–10 decoded, 0 pending; New Arrivals 3–4 decoded, 1 pending pada kunjungan pertama /pricing; Bramble Labs 711 NY 2 decoded, 0 pending
- TIDAK ADA 404 di situs ini — kelima sub-halaman redirect, tidak ada yang 404.

## Inspeksi terminal
BELUM TERAMATI — terminal diblokir (CDN 403, halaman "Just a moment..."; percobaan ulang dengan www juga 403). Homepage mentah tidak bisa diambil, tidak ada file CSS yang bisa diunduh, tidak ada nilai CSS terukur. §8A memakai observasi browser ("(teramati)") / "tidak tercatat". Tanpa bypass.

## Halaman utama (index.html)
- Top bar: "Visit one of our stores" dan "Enable Accessibility"; logo "Bramble Labs 711 NEW YORK"; navigasi utama "NEW", "BLACK FRIDAY", "TOPS", "BOTTOMS", "OUTERWEAR", "SUITING", "FOOTWEAR", "ACCESSORIES", "SALE"; kontrol "US dollar" region/language selector (ditulis deskriptif — lihat §12), Search, Account, Cart.
- Hero (terlihat sebagian di balik pop-up): gambar hijau gelap dengan model memakai mantel; teks besar "THE BIGGEST EVENT OF THE YEAR" dan "30% OFF*"; copy pendek "with code BLACKFRIDAY" dan "*Exclusions apply. In stores and online."; tautan/tombol "SHOP 30% OFF" dan "SHOP SALE". Di bawah hero, tepi atas empat gambar kategori terlihat: sweater, kemeja bergaris, celana berikat pinggang, dan pria berblazer.
- H1: "Bramble Labs 711". H2: tidak ada. H3 (4 produk Black Friday Picks): "Chamois Cape Shirt", "Donegal Fleece Quarter-Zip", "Italian Suede Dylan Jacket", "Italian Herringbone Wool Field Shirt".
- Label section (teks biasa/tautan, BUKAN heading): "OUR BLACK FRIDAY PICKS", "Bramble Labs 711 2026 Gift Guide", "Shop Cashmere", "BL X GLENMOOR: TIME & CRAFT", "THE OUTERWEAR GUIDE", "FIND YOUR STORE", "ABOUT Bramble Labs 711", dan di footer "JOIN OUR MAILING LIST".
- "OUR BLACK FRIDAY PICKS" — "A curated edit of rich textures, considered layers, and giftable styles — for you or them."; "SHOP ALL BLACK FRIDAY"; tautan kategori "30% OFF SWEATERS", "30% OFF SHIRTS", "30% OFF PANTS", "30% OFF OUTERWEAR". Empat produk, masing-masing dengan baris penawaran yang sama, tanpa tahun/kategori/tagline: "Chamois Cape Shirt" $198 — "30% off with code BLACKFRIDAY"; "Donegal Fleece Quarter-Zip" $368 — "30% off with code BLACKFRIDAY"; "Italian Suede Dylan Jacket" $998 — "30% off with code BLACKFRIDAY"; "Italian Herringbone Wool Field Shirt" $428 — "30% off with code BLACKFRIDAY".
- Angka penawaran lain di homepage: "30% OFF", "Up to 50% Off Sale", "with code BLACKFRIDAY".
- Pop-up "GET BLACK FRIDAY ACCESS": copy "Sign up to receive the latest updates on special events, new arrivals, exclusive collabs and more."; field "Enter Email Address"; tombol "JOIN THE LIST"; teks kecil merujuk privacy policy, terms of service, "Contact us", plus "* see terms and conditions". Panel kanan mengulang "THE BIGGEST EVENT OF THE YEAR 30% OFF* with code BLACKFRIDAY". Pop-up muncul saat load pertama, muncul lagi setelah reload, dan muncul lagi setelah kembali ke homepage; pada satu kunjungan singkat pop-up belum muncul. Pop-up TIDAK didismiss — scroll berulang (~0,7 layar + PageDown) membuat viewport tetap di atas: hero, pop-up, dan strip atas empat gambar kategori tetap terlihat; section tengah/footer tidak tercapai visual.
- Footer: tautan "About Us", "About Bramble Labs 711", "The Gazette", "The Mills", "Store Locations", "Customer Service", "Account Login", "FAQs", "Shipping Policy", "Return Policy", "Gift Cards", "Request a Catalog", "Size Guides", "EU Right of Withdrawal", "Terms & Policies", "Accessibility Statement", "Privacy Policy", "Notice at Collection", "Terms of Service", "Data Request", "Your Privacy Choices", "Contact", "Join Our Team", "Contact Us", "Press Inquiries", "Chat"; sosial "Instagram", "Facebook", "TikTok", "YouTube", "Pinterest"; field email "Enter your email" + tombol "Sign Up"; "© 2026 Bramble Labs 711. All Rights Reserved."; catatan mailing list diringkas: informasi yang diberikan akan disimpan sesuai privacy policy dan terms of service. TIDAK ADA email, alamat pos, atau nomor telepon di footer.
- Cookie banner (bawah viewport, homepage + sub-halaman): teks persis "We use cookies and other third-party technologies to enhance your experience, personalize content and ads, and analyze your Platform use. By using our Platforms, you agree to the use of these technologies, agree to our Terms of Service, and acknowledge our Privacy Notice. Manage Your Privacy Choices." Tombol "OK" ("dismiss cookie message"), tautan "Terms of Service", "Privacy Notice", "Your Privacy Choices". Tidak didismiss.
- Testimoni: TIDAK ADA di homepage atau di atas sub-halaman mana pun.
- Harga ditulis dengan "$" apa adanya (dolar AS).
- Gerakan: tidak ada gerakan/animasi yang teramati; halaman tampak statis di screenshot; satu-satunya perubahan adalah pop-up yang muncul setelah jeda singkat saat load/reload/kembali, yang tidak diukur waktunya. Kontrol carousel "Previous slide" / "Next slide" di homepage tidak dipakai. Durasi tidak diukur.

## Sub-halaman
- /pricing (pricing.html): redirect ke New Arrivals. H1 "NEW ARRIVALS"; intro "The latest and greatest, from new styles to seasonal essentials."; "213 results"; kontrol filter/sort "Filters", "Sort By: Best Sellers", "Availability", "Color", "Price", "Size", "On Sale"; flyout "30% OFF" di kiri bawah. 12 produk pertama: "Italian Cashmere Silk Pocket Square" $110, "Cashmere Cable Crewneck Sweater" $298, "Heavyweight Cashmere Hoodie" $398, "Italian Cashmere Scarf" $195, "Cashmere Ribbed Beanie" $128, "Cashmere Waffle Thermal Henley" $228, "Cashmere Blend Cable Beanie" $128, "Heavyweight Cashmere Scarf" $165, "Cashmere Crewneck Sweater" $228, "Heavyweight Cashmere Crewneck" $348, "Cashmere Ribbed Scarf" $145, "Italian Cashmere Crewneck Sweater" $298. Tidak ada heading/tabel harga khusus. 0 video, 0 iframe; 3–4 gambar decoded, 1 pending pada kunjungan pertama (tile produk ketiga).
- /about (about.html): redirect ke New Arrivals yang SAMA — atas identik dengan /pricing (H1, intro, "213 results", produk pertama yang sama). Tidak ada heading about atau intro perusahaan.
- /blog (blog.html): redirect ke /blogs/bramble-ny. H1 "Bramble Labs 711 NY"; tanpa intro dan tanpa post terlihat di atas — area putih kosong besar di bawah heading, di atas footer. Navigasi dan footer seperti homepage. 0 video, 0 iframe; 2 gambar decoded, 0 pending.
- /contact (contact.html): redirect ke homepage — identik dengan atas homepage (hero, pop-up, cookie banner). Tidak ada halaman kontak khusus.
- /careers (careers.html): redirect ke New Arrivals yang SAMA — atas identik dengan /pricing dan /about. Tidak ada heading careers, peran, atau intro.

### §8A DURASI & EASING (ANIMASI TERUKUR)

| No | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | Pop-up "GET BLACK FRIDAY ACCESS" muncul + scroll terkunci | scroll terkunci oleh pop-up (teramati) | tidak tercatat | Terverifikasi |
| 2 | Pop-up muncul setelah delay singkat | tidak tercatat (muncul setelah delay singkat, durasi tidak diukur) | tidak tercatat | Terverifikasi |
| 3 | 0 video di semua halaman (browser) | 0 video di semua halaman (teramati) | tidak tercatat | Terverifikasi |
| 4 | 0 iframe di semua halaman (browser) | 0 iframe di semua halaman (teramati) | tidak tercatat | Terverifikasi |
| 5 | 1 gambar pending di /pricing (New Arrivals) | tidak tercatat (1 gambar pending, teramati sekali) | tidak tercatat | Terverifikasi |
| 6 | /blog area utama putih kosong di bawah H1 "Bramble Labs 711 NY" | area utama putih kosong di bawah H1 (teramati) | tidak tercatat | Terverifikasi |
| 7 | Tidak ada gerakan/animasi teramati | tidak ada gerakan teramati (terverifikasi) | tidak tercatat | Terverifikasi |
| 8 | Terminal diblokir (CDN 403) | terminal diblokir | tidak tercatat | BELUM TERAMATI |
| 9 | Cookie banner di semua halaman | tidak tercatat (cookie banner, kehadiran saja) | tidak tercatat | Terverifikasi |
| 10 | Gambar homepage 9–10 decoded, 0 pending | tidak tercatat (gambar decoded, bukan fakta timing) | tidak tercatat | Terverifikasi |

§8A counts: 10 baris (9V/1B/0X); sel Durasi/Easing terisi: 4/20.

## §12 — Catatan dan perbedaan mentah-vs-browser
- Terminal DIBLOKIR (CDN 403 "Just a moment...", percobaan ulang juga 403) — tidak ada hitungan mentah: 0 `<video>` / `<img>` / `<h1>` / `<iframe>` mentah BELUM TERAMATI, tanpa bypass.
- Header region selector menampilkan literal "USD" di situs — di build ditulis deskriptif "US dollar" region, per keputusan mata uang Jo; literal hanya dicatat di sini.
- /pricing, /about, /careers ketiganya redirect ke New Arrivals yang sama — ketiganya dibangun dari konten New Arrivals yang sama, tanpa konten sub-halaman yang diinventarisasi.
- /contact redirect ke homepage — dibangun sebagai homepage dengan catatan redirect.
- /blog: area putih kosong besar di bawah H1 "Bramble Labs 711 NY", tanpa post — dibangun sebagai area kosong, bukan sebagai daftar post.
- Pop-up mengunci scroll — section tengah dan footer homepage dicatat dari page content, bukan dari screenshot yang discroll penuh.
- Kontrol carousel "Previous slide" / "Next slide" tidak dipakai — tidak ada gerakan carousel yang tercatat.
