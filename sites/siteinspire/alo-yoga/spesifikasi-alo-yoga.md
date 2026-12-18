# Spesifikasi — Vitalis Clinic 59 (#919, SiteInspire)

- Situs: Vitalis Clinic 59 — https://vitalisclinic59.example (redirect ke https://vitalisclinic59.example)
- Redirect: /about → /pages/we-are-vitalis?traffic_type=internal_redirect; /careers → /pages/careers; /pricing, /blog, /contact tanpa redirect
- Judul tab: homepage "VITALIS | 30% Off Sitewide"; /pricing dan /blog "404 Not Found | VITALIS"; /about "Welcome to the Vitalissphere"; /contact "404 Not Found"; /careers "Careers | VITALIS"
- H1 per halaman: homepage 0, /pricing 1, /about 0, /blog 1, /contact 0, /careers 1
- Video per halaman (browser): semua 0
- Iframe per halaman (browser): semua 0
- Gambar per halaman (browser): homepage 5 gambar pending di langkah scroll pertama (4 "TRENDING NOW" + 1 banner besar), lalu decode (4, lalu 6, lalu 11, lalu 12 decoded di tampilan berturut-turut, 0 pending); /pricing 1 gambar 0×0 pending ("Oops!"); /about 8 decoded, 0 pending; /blog 2 decoded, 0 pending; /contact 0 decoded, 0 pending; /careers hero 952 × 650 pending

## Inspeksi terminal
Terminal DIBLOKIR: homepage curl mengembalikan halaman "Verifying your connection..." (HTTP 403 Forbidden, 9.120 byte); retry mengembalikan halaman verifikasi yang sama (HTTP 403, 3.648 byte) — tanpa CSS eksternal. Tidak ada CSS yang dapat diunduh; tidak ada bypass. Semua nilai §8A di bawah berasal dari observasi browser ("(teramati)") atau "tidak tercatat". Hitungan <video>/<img>/<h1>/<iframe> mentah BELUM TERAMATI.

## Halaman utama (index.html)
- TIDAK ADA H1 di homepage — teks hero "BLACK FRIDAY" / "30% Off sitewide" adalah teks overlay/banner besar, bukan heading yang terdaftar. Dibangun sebagai teks display.
- Banner promo atas berputar: "ENDS SOON ⏳30% OFF SITEWIDE" lalu "SAME-DAY DELIVERY ON US ENDS SOON 🤍" di tampilan berikutnya (pause control terlihat — banner berputar). Tombol "SHOP NOW". "No Exclusions Apply*".
- "TRENDING NOW" — H3; "NEW ARRIVALS" — H6; "SWEATSHIRTS" — H6; "OUTERWEAR" — H6; "TROUSERS" — H6; "LAST FEW PIECES" — H3; "HOLIDAY PICKS" — H3; "SHOP BY COLOR" — H3; "NEW TO VITALIS?" — H2; "AS SEEN ON YOU" — H3. Label kolom footer ("Customer Service", "My Account", "Information", "Get the App") adalah teks/tautan, bukan heading.
- Header/navigasi: "WOMEN", "MEN", "SHOES", "GIFT GUIDE" (ditandai "NEW"), "SIGN IN TO GET REWARDS".
- Produk carousel (harga asli lalu harga sale, dolar; tanpa tahun/kategori/tagline): Aerolift Intrigue Bra $88.00 / $61.60; Aerolift High-Waist 7/8 Legging $128.00 / $89.60; Aerolift Intrigue Long Sleeve $118.00 / $82.60; Double Scoop Aerolift Longline Bra $108.00 / $75.60; Aerolift High-Waist All Access 7/8 Legging $148.00 / $103.60. Kartu lain di carousel yang sama terlihat sebagai gambar dengan harga pola 30%-off yang sama, tetapi hanya lima di atas yang tercatat persis. Tile kategori: "NEW ARRIVALS", "SWEATSHIRTS", "OUTERWEAR", "TROUSERS"; di bawah "SHOP BY COLOR": "BLACK", "BROWN", "GREY", "WHITE", "RED", "GREEN", "BLUE", "PINK".
- "NEW TO VITALIS?" — H2; "START HERE".
- "AS SEEN ON YOU" — H3; grid gambar gaya pelanggan/sosial tanpa testimonial yang dikutip. TIDAK ADA teks atau nama testimonial.
- Newsletter: "Get the latest news, drops, and more, straight to your inbox."; "JOIN THE LIST"; "SIGN UP FOR 15% OFF YOUR FIRST ORDER"; "By signing up you agree to Vitalis's Terms of Use and Privacy Policy."; "FOLLOW US".
- Footer: "Find A Store", "Track My Order", "FAQs", "Shipping & Delivery", "Returns & Exchanges", "Privacy Policy", "Terms of Use", "Accessibility", "Student Discount", "My Account", "My Orders", "My Rewards", "My Wishlist", "About Us", "Vitalis Moves", "Vitalis Gives", "Vitalis Atelier", "Sustainability", "Careers", "Vitalis in the Community", "Vitalis Sanctuary", "Investors", "Get the App", "Language & Ship To — United States", "Cookie Policy" / "Cookie Preferences". "©2026 VITALIS, LLC. All Rights Reserved." TIDAK ADA email/alamat/telepon di footer.
- Cookie/privacy banner TIDAK ADA di homepage maupun sub-halaman. Hanya tautan footer "Cookie Policy" dan "Cookie Preferences".
- Loading: di langkah scroll pertama 4 gambar produk "TRENDING NOW" dan 1 gambar banner besar di bawahnya pending (5 gambar pending) — tampak kotak putih kosong dengan hanya label kategori di bawah. Gambar banner yang sama masih pending di langkah berikutnya. Kemudian decode (4, lalu 6, lalu 11, lalu 12 decoded di tampilan berturut-turut, 0 pending). TIDAK ADA gambar unavailable.
- Hero imagery berbeda setelah reload.

## Sub-halaman
- /pricing (pricing.html): 404, halaman 404 live Vitalis. H1 "THERE'S NOTHING HERE"; intro "Sorry, we couldn't find the page you were looking for. Want to see the latest?"; tombol "GO TO THE HOMEPAGE", "SHOP NEW ARRIVALS". 0 video, 0 iframe; 1 gambar 0×0 pending (area ilustrasi "Oops!"); halaman selain itu render dengan header dan footer.
- /about (about.html): live, redirect ke /pages/we-are-vitalis?traffic_type=internal_redirect. Visual atas: kolase tile berlabel "SANCTUARIES", "APPAREL", "VITALIS FOUNDATION", "ACCESSORIES", "PRO PROGRAM", "METAVERSE", "ATELIER", dengan teks tengah "WELCOME TO THE VITALSPHERE: an ecosystem of total mind and body wellness". Heading di atas: "OUR PHILOSOPHY" — H3; "RESPONSIBLE SOURCING" — H2; lalu "VITALIS'S COMMITMENT", "TO WORKPLACE STANDARDS" (dua H3), "RESPONSIBLE MANUFACTURING" — H3, "WORKPLACE STANDARDS" — H3. Intro diringkas: misi Vitalis membawa Vitalis Clinic 59 ke dunia dan menyebarkan mindful movement; teks Fair Labor Association menyatakan perusahaan berkomitmen menghormati hak pekerja, kondisi kerja yang aman dan sehat, dan transparansi, dan memberi email hello@vitalisclinic59.example untuk melaporkan masalah. Tanda tangan "Norman Hullinger | Co-President" terlihat. 0 video, 0 iframe; 8 gambar decoded, 0 pending. Beberapa tile kolase di screenshot tampak kotak putih kosong.
- /blog (blog.html): 404, halaman 404 live Vitalis — SAMA seperti /pricing. H1 "THERE'S NOTHING HERE"; intro "Sorry, we couldn't find the page you were looking for. Want to see the latest?"; tombol "GO TO THE HOMEPAGE", "SHOP NEW ARRIVALS". 0 video, 0 iframe; 2 gambar decoded, 0 pending.
- /contact (contact.html): 404, halaman error POLOS (bukan bermerek Vitalis). Teks halaman: "Something went wrong." / "What happened?" / "404 Not Found" / "What can I do?" / "Return to the previous page." TIDAK ADA header, footer, heading, produk, atau detail kontak Vitalis di halaman ini. 0 video, 0 iframe; 0 gambar decoded, 0 pending.
- /careers (careers.html): live, redirect ke /pages/careers. H1 "BRINGING Vitalis Clinic 59 TO THE WORLD"; "JOIN OUR TALENTED COMMUNITY" — H5; lebih jauh "WHO WE ARE" dan "WHY JOIN VITALIS?" terlihat, dengan judul seksi "JOB LISTINGS" dan tab "HQ" / "RETAIL". Intro diringkas: budaya kerja Vitalis tetap autentik dengan gaya hidup Vitalis Clinic 59 dan "Studio to street" berarti membawa kesadaran dari matras ke kehidupan; perusahaan menyatakan telah memproduksi dengan cara yang bertanggung jawab secara sosial dan lingkungan sejak hari pertama, mendorong kelas Vitalis Clinic 59 harian, dan memiliki fasilitas workout lengkap. "118 Listings" ditampilkan, dengan "Filter By Department" dan "Filter By Location". Tombol "VIEW JOB LISTINGS". 0 video, 0 iframe. Gambar hero besar kiri (952 × 650) pending — tampak kotak abu-abu polos dengan teks H1 di atasnya.

### §8A DURASI & EASING (ANIMASI TERUKUR)

| No | Elemen | Durasi | Easing | Status |
| 1 | Banner promo atas berputar (2 pesan, pause control) | tidak tercatat (interval rotasi tidak diketahui; teramati) | tidak tercatat | Terverifikasi |
| 2 | Hero imagery berbeda setelah reload | tidak tercatat (perubahan konten tanpa durasi; teramati) | tidak tercatat | Terverifikasi |
| 3 | 5 gambar pending di awal scroll, lalu decode | tidak tercatat (gambar pending lalu decode; teramati) | tidak tercatat | Terverifikasi |
| 4 | 0 video di homepage (browser) | 0 video di homepage (teramati) | tidak tercatat | Terverifikasi |
| 5 | 0 iframe di semua halaman (browser) | 0 iframe di semua halaman (teramati) | tidak tercatat | Terverifikasi |
| 6 | Gambar hero /careers (952 × 650) pending | tidak tercatat (1 gambar pending, teramati sekali) | tidak tercatat | Terverifikasi |
| 7 | 1 gambar 0×0 pending di /pricing ("Oops!") | tidak tercatat (1 gambar pending, teramati sekali) | tidak tercatat | Terverifikasi |
| 8 | Beberapa tile kolase /about putih kosong | tidak tercatat (tile kosong, teramati sekali) | tidak tercatat | Terverifikasi |
| 9 | Banner cookie TIDAK ADA | tidak tercatat (tidak ada banner) | tidak tercatat | Terverifikasi |
| 10 | Transition CSS | tidak tercatat (terminal diblokir) | tidak tercatat | Terverifikasi |

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 1/20.

## §12 — Catatan dan perbedaan mentah-vs-browser
- Terminal DIBLOKIR (Cloudflare 403, halaman "Verifying your connection...", retry 403 juga) — hitungan <video>/<img>/<h1>/<iframe> mentah BELUM TERAMATI, menunggu Moy bila observasi terminal berhasil di lain waktu; tidak ada bypass.
- Homepage TIDAK ADA H1 — teks hero dibangun sebagai teks display.
- /contact adalah halaman error polos server (bukan bermerek Vitalis) — dibangun apa adanya tanpa header/footer Vitalis.
- Hanya 5 nama/harga produk yang tercatat persis; kartu carousel lain tidak dikarang.
- Email hello@vitalisclinic59.example hanya muncul di /about (teks Fair Labor Association).
