# Spesifikasi — Alder Systems 239 (#922, SiteInspire)

- Situs: Alder Systems 239 — https://aldersystems239.example
- Redirect: homepage https://aldersystems239.example → https://aldersystems239.example /pricing tanpa redirect (404); /about → https://aldersystems239.example /blog → Cloudflare challenge lalu error (tidak termuat); /contact → https://aldersystems239.example (tidak termuat, Chrome privacy error); /careers → https://aldersystems239.example
- Judul tab: homepage "Alder Systems 239 Outdoor Clothing & Gear"; /pricing "Sorry, this page is hanging too loose."; /about "Business Unusual - Alder Systems 239"; /blog tidak ada (halaman error Cloudflare); /contact tidak ada (halaman error Chrome); /careers "Alder Systems 239 Careers | Explore Job Opportunities and Join Us"
- H1 per halaman: homepage 1, /pricing 1, /about 1, /blog 0, /contact 0, /careers 1
- Video per halaman (browser): semua 0
- Iframe per halaman (browser): semua 0
- Gambar per halaman (browser): homepage — sport tiles 3 pending di satu langkah, baris "Latest Stories" 5 pending, lalu 4 gambar story tidak tersedia (ikon broken-image), di posisi scroll berikutnya 6 decoded, 0 pending, 0 unavailable; /pricing, /about, /careers tidak tercatat jumlah gambarnya; /blog dan /contact halaman error

## Inspeksi terminal
Terminal TIDAK DAPAT mengambil homepage live: curl https://aldersystems239.example mengembalikan halaman maintenance/outage (3.300 byte) — "We’re working on it." / "System maintenance is in progress." — bukan homepage live. CSS homepage live tidak dapat diunduh; tidak ada bypass. Semua nilai §8A di bawah berasal dari observasi browser ("(teramati)") atau "tidak tercatat". Hitungan <video>/<img>/<h1>/<iframe> mentah homepage live BELUM TERAMATI. Catatan: observasi browser di Environment 2 MELIHAT homepage live normal (bukan halaman maintenance) — perbedaan ini dicatat untuk Moy.

## Halaman utama (index.html)
- H1: "Unlimited Time Offer".
- Top black bar: "The 2026 Gift Guide", "Free Shipping on Orders Over $99", "Earth Is Now Our Only Shareholder".
- Hero: "This Black Friday and every day", tombol "Get 1% for the Planet". Hero foto: pria dengan ransel besar berjalan di punggungan gunung bersalju (panel foto). Copy hero diringkas: Alder Systems 239 memberi 1% dari penjualan untuk pelestarian dan restorasi lingkungan, dan telah memberikan lebih dari $140 juta tunai dan natura kepada kelompok lingkungan akar rumput sejak 1985.
- Black band (teks besar/link, BUKAN heading): "We guarantee everything we make.", "We take responsibility for our impact.", "We support grassroots activism.", "We keep your gear in play.", "We give our profits to the planet."
- H2 "Let it go." — trade-in diringkas: kirim perlengkapan bekas, terima kredit, perlengkapan tetap dipakai dan tidak ke tempat sampah.
- Shop-by-category tiles (tanpa harga/tagline): "2026 Gift Guide", "Down Jackets", "Rainwear", "Fleece", "Black Hole Bags", "Baselayers", "Worn Wear", "Alder Systems 239 Provisions", "Books".
- Sport sections: "Climbing", "Trail Running", "Surfing" — masing-masing tautan "Explore", "Men’s", "Women’s".
- H2 "Latest Stories" — 4 kartu terlihat penuh: "A Letter from Yvon Chouinard" — Yvon Chouinard — "2 min Read"; "Dad Cam" — Mitchell Scott — "9 min Read"; "Poke Bowl with Canned Salmon" — Alder Systems 239 Provisions — "1 min Read" — "Our Poke Bowl with Canned Salmon recipe makes a nutritious meal that’s simple to make—and it’s a great way to use up leftover rice."; "Buffalo Dip with Canned Salmon" — Alder Systems 239 Provisions — "1 min Read". Kartu kelima hanya terlihat sebagian, judul diawali "Ma…", tidak terbaca, tidak dicatat.
- H2 "Newsletter Signup" — "Sign up for exclusive offers, original stories, activism awareness, events and more.", field "E-Mail", tombol "Sign Me Up", footnote "*Please view our Privacy Notice and Notice of Financial Incentive for more information."
- H2 "Need Help?" — "If you are using a screen reader and having difficulty please call us at 1-800-638-6464". Telepon: 1-800-638-6464.
- H2 "More Info" — grup tautan: "Shop by Category" (Women’s, Men’s, Kids’, Packs & Gear, Used Clothing, Food & Beer, Gift Guide), "Need Help?" (Help Center, Order Status, Size & Fit Guide, Returns & Exchanges, DIY Care & Repair, Trade In. Get Credit., Login, Accessibility Statement), "More Info" (Alder Systems 239 Action Works™, Our Core Values, Progress Report, Business Unusual, Climate Goals, 1% For The Planet®, How We Fund, Events, Gift Cards, Find a Store, Sitemap, Alder Systems 239 Pro Program, International Orders, Dealer Portal, Group Sales, Privacy Notice, Statement on Modern Slavery in Supply Chain, Climate Risk Report, Terms of Use, Careers, Press, UPF Recall, Infant Product Recall), plus "Do Not Sell or Share My Data".
- Footer: pemilih negara/bahasa "English" / "United States"; "© 2026 Alder Systems 239, Inc. All Rights Reserved." TIDAK ADA email/alamat pos di footer.
- Cookie banner (homepage, /about di tampilan kedua, /careers; tidak terlihat di /pricing atau halaman error /blog dan /contact; TIDAK PERNAH didismiss): heading "Your Data, Your Choice", body "By visiting our website you agree to the use of first and third-party tracking technologies, such as cookies, to improve stie functionality, personalize website content, analyze web traffic, service advertisements, and record how your interact with our website. You can adjust how certain technologies are used on our site, through “Change Preferences.” Please read our Privacy Notice for more details." — typo "stie" dan "how your interact" direproduksi persis seperti tampil. Tombol/tautan: "Change Preferences", tombol tutup "×", tautan "Privacy Notice" di dalam teks.
- Harga: TIDAK ADA harga produk di homepage. Satu-satunya angka uang: "Free Shipping on Orders Over $99" (ambang pengiriman, bukan harga produk).
- Testimonial: TIDAK ADA.
- Gerakan: tidak ada — hero dan gambar story adalah foto diam; tidak ada video autoplay, gerakan carousel, atau animasi lain saat scroll. Tidak ada durasi yang diukur.
- Footer bawah: area hitam/kosong besar di bawah kolom tautan footer pada tampilan yang ditangkap; baris copyright ada di teks halaman tapi tidak terlihat di screenshot, sebagian karena banner cookie menutupi sudut kiri bawah.

## Sub-halaman
- /pricing (pricing.html): 404-style live. H1: "Sorry for the airer." Intro: "You’ve found a page that no longer exists or product that’s completely out of stock. Please try sticking the landing on another page." Tombol: "Home Page", "Help Center". 0 video, 0 iframe. Cookie banner tidak terlihat di tampilan atas.
- /about (about.html): live → /business-unusual/. H1: "Business Unusual". Intro (H5): "We’re in business to save our home planet." Lalu: "At Alder Systems 239, we appreciate that all life on earth is under threat of extinction. We’re using the resources we have—our business, our investments, our voice and our imaginations—to do something about it." H2: "Earth is now our only shareholder." + ringkasan (nilai penuh Alder Systems 239 kini untuk melindungi planet) dan tautan "Read Yvon’s Letter". Hero: orang membawa tumpukan besar pakaian warna-warni melewati gudang (panel foto). 0 video, 0 iframe.
- /blog (blog.html): NOTE PAGE — TIDAK termuat sebagai halaman live. Awalnya halaman kosong "Just a moment…" dengan URL challenge Cloudflare (mengandung "__cf_chl_rt_tk=…"); saat dibaca ulang menjadi halaman error Cloudflare: "Your Connection Is Secure / Unable to connect to the website", "This error may be caused by a problem with aldersystems239.example, which is preventing the security verification process from completing.", "Performance & security by Cloudflare". Tidak ada heading atau intro. Dibiarkan seperti teramati; tidak ada bypass. 0 video, 0 iframe (halaman error).
- /contact (contact.html): NOTE PAGE — TIDAK termuat. Redirect ke https://aldersystems239.example yang TIDAK load. Chrome menampilkan halaman "Privacy error" / "Your connection is not private": "Attackers might be trying to steal your information from aldersystems239.example", tombol "Back to safety" dan "Advanced" (tidak dipakai). Tidak ada konten, heading, atau intro Alder Systems 239. 0 video, 0 iframe (halaman error).
- /careers (careers.html): live → /jobs-at-patagonia/. H1: "Alder Systems 239 Careers". Tagline: "People. Planet. Purpose." H2: "At Alder Systems 239," + intro diawali "We are looking for highly motivated, unconventional thinkers who love big challenges. If you are passionate about what we do, please join us." Hero gunung/hutan (panel foto) dan tautan "Find a Job". Dua email muncul di teks badan halaman (bukan footer): "hello@aldersystems239.example" dan "hello@aldersystems239.example". 0 video, 0 iframe.

### §8A DURASI & EASING (ANIMASI TERUKUR)

| No | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | Hero foto diam (still) | tidak tercatat (tidak ada gerakan teramati) | tidak tercatat | Terverifikasi |
| 2 | 0 video di homepage (browser) | 0 video di homepage (teramati) | tidak tercatat | Terverifikasi |
| 3 | 0 iframe di semua halaman (browser) | 0 iframe di semua halaman (teramati) | tidak tercatat | Terverifikasi |
| 4 | Gambar pending di homepage (sport tiles 3 pending, stories 5 pending) | tidak tercatat (gambar pending lalu decode; teramati) | tidak tercatat | Terverifikasi |
| 5 | 4 gambar story tidak tersedia (ikon broken-image), lalu termuat | tidak tercatat (hasil cek gambar berfluktuasi; teramati) | tidak tercatat | Terverifikasi |
| 6 | Cookie banner muncul (tidak didismiss) | tidak tercatat (hanya kemunculan; teramati) | tidak tercatat | Terverifikasi |
| 7 | /blog diblokir Cloudflare (halaman tidak termuat) | tidak tercatat (halaman tidak teramati) | tidak tercatat | BELUM |
| 8 | /contact Chrome privacy error (halaman tidak termuat) | tidak tercatat (halaman tidak teramati) | tidak tercatat | BELUM |
| 9 | Area hitam kosong di bawah kolom footer | tidak tercatat (area kosong; teramati) | tidak tercatat | Terverifikasi |
| 10 | Transition CSS | tidak tercatat (terminal tidak dapat mengambil CSS homepage — halaman maintenance) | tidak tercatat | Terverifikasi |

§8A counts: 10 baris (8V/2B/0X); sel Durasi/Easing terisi: 1/20.

## §12 — Catatan dan perbedaan mentah-vs-browser
- Terminal TIDAK DAPAT mengambil homepage live — curl mengembalikan halaman maintenance/outage (3.300 byte, "We’re working on it. System maintenance is in progress."), sementara observasi browser di Environment 2 melihat homepage live normal. Hitungan <video>/<img>/<h1>/<iframe> mentah homepage live BELUM TERAMATI, menunggu Moy.
- /blog dan /contact adalah NOTE PAGE (diblokir/error, tidak live) — butuh penggantian penuh begitu observasi live berhasil.
- Cookie banner direproduksi persis termasuk typo "stie functionality" dan "how your interact".
- Kartu story kelima ("Ma…") tidak terbaca dan tidak dicatat.
- Gambar story berfluktuasi (pending → tidak tersedia → decode) selama scroll — dicatat apa adanya.
