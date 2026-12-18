# Spesifikasi — Lumen Craft 424 (#937, SiteInspire)

- Situs: Lumen Craft 424 — https://lumencraft424.example
- Redirect: homepage https://lumencraft424.example → https://lumencraft424.example /about → https://lumencraft424.example /pricing, /blog, /contact, /careers tanpa redirect
- Judul tab: homepage "Lumen Craft 424 | Clothing & Accessories"; /pricing, /blog, /careers "404 Not Found – Lumen Craft 424"; /about "About Us | Lumen Craft 424"; /contact "404 Not Found"
- H1 per halaman: homepage 0, /pricing 0, /about 0, /blog 0, /contact 0, /careers 0
- Video per halaman (browser): homepage 0, /pricing 0, /about 0, /blog 0, /contact 0, /careers 0
- Iframe per halaman (browser): homepage 0, /pricing 0, /about 0, /blog 0, /contact 0, /careers 0
- Gambar per halaman (browser): homepage 2 decoded, 0 pending, 0 unavailable; /pricing, /about, /blog, /careers masing-masing 1 decoded (logo); /contact 0 decoded

## Inspeksi terminal
Terminal diblokir: curl https://lumencraft424.example mengembalikan HTTP 403 (bot-check proxy "Verifying your connection..."), 9.124 byte pada percobaan pertama dan 10.495 byte pada retry — tanpa bypass. Jumlah mentah BELUM TERAMATI; §8A dari observasi browser.

## Halaman utama (index.html)
- Homepage sangat pendek: satu foto hero full-bleed hitam-putih, lalu footer. Scroll ~0,7 layar mencapai footer setelah langkah pertama; langkah kedua tidak bergerak lagi.
- Hero: wanita berambut gelap panjang berbaju putih, di tengah, dengan latar pucat; tanpa heading, caption, call to action, atau harga terlihat. Hero adalah satu tautan gambar tanpa teks terlihat. Dibangun sebagai panel berlabel.
- TIDAK ADA heading H1/H2/H3 di homepage — tidak ada teks heading yang terlihat maupun yang ada di konten halaman. Ini temuan struktur, bukan bagian yang terlewat: tidak ada section antara hero dan footer.
- Header (semua halaman template situs): banner hitam di atas saat load pertama: "Due to high order volumes your order may be subject to slight delays. Thank you for your patience." Navigasi kiri: "Women", "Men", "Handbags", "Sale", "Home", "Collections", "Special Projects", "Galerie". Tengah: "Lumen Craft 424". Kanan: "Search", "Stores", "Saved", "Login", "Bag (0)".
- Footer: form newsletter "Subscribe to our Newsletter", field "Your email address", checkbox "I have read and understood the Privacy Policy"; "Choose language: English"; "Select country: United States"; tautan "About the Brand", "Stores", "Architecture", "Contact Us", "Instagram", "Shipping", "Return Policy", "Start a Return", "FAQ", "Legal & Privacy", "Accessibility"; "Lumen Craft 424 © 2026".
- TIDAK ADA cookie banner. TIDAK ADA harga di homepage. TIDAK ADA produk/karya unggulan. TIDAK ADA testimoni. TIDAK ADA kontak footer (email, alamat pos, telepon).
- Setelah reload: banner hitam penundaan pesanan tidak lagi ditampilkan, dan panel newsletter terpusat muncul di atas footer — "Subscribe to our Newsletter", "Your email address", tombol "Subscribe", checkbox privacy-policy. Panel dibiarkan (tidak didismiss) sehingga sebagian menutupi footer; footer sudah dibaca lengkap sebelum reload. Form footer load pertama yang dibangun; panel pasca-reload dicatat di sini.
- Gerakan: tidak ada yang teramati. Hero, navigasi, dan footer statis; tidak ada carousel, autoplay, atau gerakan lain saat scroll/reload. Durasi tidak diukur.

## Sub-halaman
- /pricing (pricing.html): 404, template situs. TIDAK ADA heading dan TIDAK ADA intro copy. Area utama hanya berisi tiga tautan bergaris bawah di tengah: "Women's New Arrivals", "Handbags New Arrivals", "Men's New Arrivals", lalu area putih kosong besar, lalu footer standar. Kata "404" hanya ada di judul tab, bukan di badan halaman.
- /about (about.html): live, redirect ke /pages/about-us. TIDAK ADA heading yang terlihat di atas. Intro berupa satu paragraf terpusat — DIRINGKAS (bukan dikutip penuh): Lumen Craft 424 didirikan 2005 oleh Mara Vell dan Ines Vell, fokus pada kain luar biasa, detail sempurna, dan jahitan presisi, dengan perspektif abadi dan semangat halus yang understated. Sisa tampilan atas di bawahnya adalah ruang putih kosong.
- /blog (blog.html): 404, template situs, bentuk sama seperti /pricing — hanya tiga tautan "New Arrivals" yang sama dan area putih kosong besar.
- /contact (contact.html): 404, halaman error polos TANPA header, navigasi, logo, atau footer situs. Teks terlihat: "Something went wrong.", H3 "What happened?", "404 Not Found", H3 "What can I do?", tautan "Return to the previous page."
- /careers (careers.html): 404, template situs, bentuk sama seperti /pricing dan /blog — hanya tiga tautan "New Arrivals" yang sama.
- TIDAK ADA harga di atas sub-halaman mana pun. TIDAK ADA testimoni.

### §8A DURASI & EASING (ANIMASI TERUKUR)

| No | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | Banner hitam penundaan pesanan hilang setelah reload | tidak tercatat (banner hilang setelah reload, durasi tidak diukur) | tidak tercatat | Terverifikasi |
| 2 | Panel newsletter muncul setelah reload di atas footer | tidak tercatat (panel muncul setelah reload, durasi tidak diukur) | tidak tercatat | Terverifikasi |
| 3 | 0 video di semua halaman (browser) | 0 video di semua halaman (teramati) | tidak tercatat | Terverifikasi |
| 4 | 0 iframe di semua halaman (browser) | 0 iframe di semua halaman (teramati) | tidak tercatat | Terverifikasi |
| 5 | Hero statis, tanpa gerakan | tidak ada gerakan teramati (terverifikasi) | tidak tercatat | Terverifikasi |
| 6 | Area kosong putih besar di halaman 404 | tidak tercatat (area kosong, bukan fakta timing) | tidak tercatat | Terverifikasi |
| 7 | Area kosong putih besar di bawah intro /about | tidak tercatat (area kosong, bukan fakta timing) | tidak tercatat | Terverifikasi |
| 8 | Terminal diblokir (bot-check proxy 403) | terminal diblokir | tidak tercatat | BELUM TERAMATI |
| 9 | Tidak ada cookie banner | tidak tercatat (tidak ada cookie banner) | tidak tercatat | Terverifikasi |
| 10 | 2 gambar decoded di homepage, 1 di sub-halaman (logo) | tidak tercatat (jumlah <img> bukan fakta timing) | tidak tercatat | Terverifikasi |

§8A counts: 10 baris (9V/1B/0X); sel Durasi/Easing terisi: 2/20.

## §12 Catatan lain
- TIDAK ADA H1 di halaman mana pun (homepage 0, kelima sub-halaman 0).
- Kata "404" di halaman 404 template hanya ada di judul tab — TIDAK ADA teks "404" di badan halaman; dibangun sesuai itu.
- /contact adalah halaman error polos yang berbeda dari template 404 situs — dibangun tanpa header/nav/logo/footer.
- Intro /about diringkas, bukan dikutip penuh.
- Panel newsletter pasca-reload dicatat sebagai varian; form footer load pertama yang dibangun.
- Terminal diblokir (bot-check proxy 403, 2 percobaan) — jumlah mentah BELUM TERAMATI.
