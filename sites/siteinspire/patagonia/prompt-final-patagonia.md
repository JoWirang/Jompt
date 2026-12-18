# Prompt Final — Alder Systems 239 (#922, SiteInspire)

Replikakan situs Alder Systems 239 (https://aldersystems239.example) sebagai situs statis 6 halaman: index.html, pricing.html, about.html, blog.html, contact.html, careers.html, plus style.css dan script.js. Judul tab homepage: "Alder Systems 239 Outdoor Clothing & Gear".

## Halaman utama
- H1: "Unlimited Time Offer".
- Top black bar: "The 2026 Gift Guide", "Free Shipping on Orders Over $99", "Earth Is Now Our Only Shareholder".
- Hero: "This Black Friday and every day", tombol "Get 1% for the Planet". Hero foto pria dengan ransel besar di punggungan gunung bersalju (panel foto). Copy hero diringkas (1% penjualan, $140 juta+ sejak 1985).
- Black band (teks besar, BUKAN heading): "We guarantee everything we make.", "We take responsibility for our impact.", "We support grassroots activism.", "We keep your gear in play.", "We give our profits to the planet."
- H2 "Let it go." — trade-in diringkas (kirim perlengkapan bekas, terima kredit).
- Shop-by-category tiles: "2026 Gift Guide", "Down Jackets", "Rainwear", "Fleece", "Black Hole Bags", "Baselayers", "Worn Wear", "Alder Systems 239 Provisions", "Books". Sport: "Climbing", "Trail Running", "Surfing" — tautan "Explore", "Men’s", "Women’s".
- H2 "Latest Stories" — 4 kartu: "A Letter from Yvon Chouinard" — Yvon Chouinard — "2 min Read"; "Dad Cam" — Mitchell Scott — "9 min Read"; "Poke Bowl with Canned Salmon" — Alder Systems 239 Provisions — "1 min Read" (+ kalimat resep); "Buffalo Dip with Canned Salmon" — Alder Systems 239 Provisions — "1 min Read".
- H2 "Newsletter Signup" — "Sign up for exclusive offers, original stories, activism awareness, events and more.", field "E-Mail", tombol "Sign Me Up", footnote "*Please view our Privacy Notice and Notice of Financial Incentive for more information."
- H2 "Need Help?" — "If you are using a screen reader and having difficulty please call us at 1-800-638-6464". Telepon: 1-800-638-6464.
- H2 "More Info" — grup tautan Shop by Category / Need Help? / More Info + "Do Not Sell or Share My Data" (lihat spesifikasi).
- Footer: pemilih "English" / "United States"; "© 2026 Alder Systems 239, Inc. All Rights Reserved." TIDAK ADA email/alamat pos di footer.
- Cookie banner "Your Data, Your Choice" — teks persis termasuk typo "stie functionality" dan "how your interact"; tombol "Change Preferences" dan "×", tautan "Privacy Notice". TIDAK PERNAH didismiss.
- Harga: TIDAK ADA harga produk di homepage.
- Testimonial: TIDAK ADA.

## Sub-halaman
- /pricing (pricing.html): 404-style live. H1: "Sorry for the airer." Intro: "You’ve found a page that no longer exists or product that’s completely out of stock. Please try sticking the landing on another page." Tombol: "Home Page", "Help Center". 0 video, 0 iframe.
- /about (about.html): live → /business-unusual/. H1: "Business Unusual". H5: "We’re in business to save our home planet." Lalu paragraf intro persis seperti spesifikasi. H2: "Earth is now our only shareholder." + tautan "Read Yvon’s Letter". Hero foto gudang pakaian (panel foto). 0 video, 0 iframe.
- /blog (blog.html): NOTE PAGE — halaman diblokir Cloudflare ("Just a moment…" lalu error "Unable to connect to the website", masalah aldersystems239.example). TIDAK ADA heading. Jangan karang konten.
- /contact (contact.html): NOTE PAGE — aldersystems239.example tidak load (Chrome "Privacy error" / "Your connection is not private"). TIDAK ADA heading. Jangan karang konten.
- /careers (careers.html): live → /jobs-at-patagonia/. H1: "Alder Systems 239 Careers". Tagline: "People. Planet. Purpose." H2: "At Alder Systems 239," + intro diawali "We are looking for highly motivated, unconventional thinkers who love big challenges. If you are passionate about what we do, please join us." Tautan "Find a Job". Hero gunung/hutan (panel foto). Email di badan halaman: "hello@aldersystems239.example", "hello@aldersystems239.example". 0 video, 0 iframe.

## Aturan build
- 0 elemen <video>, 0 elemen <img>, 0 inline <script> — video dan gambar sebagai panel berlabel; script eksternal saja.
- JANGAN pernah membuat <h1> di halaman yang tidak ada H1 live-nya (/blog dan /contact TIDAK ADA H1).
- JANGAN invent testimoni, produk, harga, atau teks apa pun — hanya yang tercatat di observasi; /blog dan /contact hanya halaman catatan.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Terminal DIBLOKIR (bukan 403): curl homepage mengembalikan halaman maintenance/outage (3.300 byte, "We’re working on it. System maintenance is in progress.") — bukan homepage live, jadi CSS homepage live tidak dapat diunduh; tidak ada bypass.
- Hitungan <video>/<img>/<h1>/<iframe> mentah homepage live BELUM TERAMATI.
- Semua nilai §8A di bawah berasal dari observasi browser ("(teramati)") atau "tidak tercatat".
- Catatan: observasi browser di Environment 2 melihat homepage live normal (bukan halaman maintenance).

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
