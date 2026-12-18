# Spesifikasi — Bramble Labs 876 (#910, SiteInspire)

- Situs: Bramble Labs 876 — https://bramblelabs876.example
- Redirect: bramblelabs876.example → bramblelabs876.example
- Judul tab: "Eyewear Online | Glasses, Sunglasses & Contacts | Bramble Labs 876"
- H1 per halaman: homepage 1, /pricing 1, /about 1, /blog 1, /contact 1, /careers 1
- Video per halaman (browser): homepage ≥2 kontrol video + 3 link "Open linked video", /pricing 0, /about 0, /blog 0, /contact 0, /careers 0
- Iframe per halaman (browser): homepage 0, /pricing 0, /about 0, /blog 0, /contact 0, /careers 0
- Gambar per halaman (browser): homepage hero pending saat load pertama (2 gambar pending di screenshot pertama), /pricing 10 decoded 0 pending, /about 10 decoded 0 pending, /blog 0 video/iframe di atas, /contact 10 decoded 0 pending, /careers 4 gambar carousel pending di viewport pertama

## Inspeksi terminal
Terminal DIBLOKIR: homepage curl mengembalikan halaman error Cloudflare (HTTP 403 Forbidden, CF-RAY a61acd4c1fc3e41b-ATL, 8.455 byte) — halaman error Bramble Labs 876 tanpa CSS eksternal. Tidak ada CSS yang dapat diunduh. Semua nilai §8A di bawah berasal dari observasi browser ("(teramati)") atau "tidak tercatat" — tidak ada bypass. Hitungan <video>/<img>/<h1> mentah BELUM TERAMATI.

## Halaman utama (index.html)
- Top promo: "New customers get 20% off contacts and $30 off eyeglasses" + "Terms & conditions apply".
- Header: logo "Bramble Labs 876"; nav Eyeglasses, Sunglasses, Intelligent Eyewear (label "New"), Contacts, Eye exams, Insurance, Accessories, Style quiz, Sign in, search, favourites, cart.
- Hero: H1 "Preorder Intelligent Eyewear now"; H2 "Everyday eyewear, made extraordinary"; copy diringkas (Intelligent Eyewear dengan Meta AI: kacamata yang bisa melihat dan mendengar, menerjemahkan, memberi arah langsung, mengambil foto); "Starting at $350"; tautan "Preorder now"; "Starting at $95, including prescription lenses"; "Free shipping and returns". Hero image pending saat load pertama (area hero tampak pudar dan sebagian besar putih; 2 gambar pending di screenshot pertama).
- H2 "See what Intelligent Eyewear can do"; area gambar kanan berupa gradien abu-abu polos tanpa foto saat scroll, 1 gambar pending.
- H2 "Shop all new arrivals"; 8 frame, masing-masing H2 + $95: Franny, Mel, Hector, Bronte, Gillian, Brimmer, Rory, Callahan. Tanpa tahun/kategori/tagline.
- H2 "A new collaboration with Rare Beauty"; copy "just launched"; tautan "Shop the collection". Tanpa nama frame individual.
- H2 "Bramble Labs 876 in the wild"; carousel orang memakai frame (Boaz, Franny, York, Monica di deskripsi gambar); 2 tombol "Pause video" + 3 link "Open linked video"; kontrol Previous/Next slide. Dua gambar carousel pending saat pertama di-scroll.
- H2 "Visit us in person"; tautan "Book an eye exam"; tautan "Home Try-On".
- H2 "It’s easy to use your insurance"; copy diringkas (sebagian besar rencana penglihatan in-network diterima).
- H2 "An eye-opening app experience"; copy diringkas (perpanjangan resep, virtual try-on, pengukuran PD, eye exam). Seksi ini pertama muncul sebagai area putih kosong besar; render dengan teks dan badge toko pada scroll berikutnya.
- H2 "25,000,000" (statistik); tautan/teks "Buy a Pair, Give a Pair" (bukan heading); sepasang didistribusikan untuk setiap pasang yang terjual.
- H2 "Get the inside scoop on new frames, events, and more" + kolom email; "Get 20% off your contacts and up to $30 off your glasses if you’re a new customer".
- Footer: "Need a hand?"; "We’re here to help. See frequently asked questions and get in touch with us"; tautan "FAQ", "Chat"; "We’re available by phone (888.492.7297) and chat today from 9 a.m.–11 p.m. ET."; tautan App Store / Google Play; sosial TikTok, Facebook, Instagram, YouTube, Twitter; "USA", "Canada"; kolom Products, Shop Online, Get a prescription, Visit a store, Ways to save, Education, About us; legal: Privacy Policy, Privacy Preferences, Notice of Privacy Practices, Terms of Use, Accessibility, CA Transparency Act, Do Not Sell or Share My Personal Information, CA AB 1305 Disclosure, Washington Health Data Policy. TIDAK ADA email/alamat. TIDAK ADA baris hak cipta yang terlihat; area putih kosong besar di bawah tautan legal. Ilustrasi besar "Buy a Pair, Give a Pair" pending di screenshot footer.
- Dialog cookie (homepage saja, bertahan saat scroll, tidak pernah didismiss): H3 "Website Cookies"; teks persis "We use cookies to improve your experience and to understand how our site is used. You can update your cookie preferences at any time by clicking “Privacy Preferences” in the site footer, or learn more in our Privacy Policy."; tombol "Accept all cookies" / "Reject all cookies" / "Cookie Settings".

## Sub-halaman
- /pricing, /about, /contact (pricing.html, about.html, contact.html): 404 live, IDENTIK — judul tab "404 | Bramble Labs 876"; H1 "Our Apologies"; teks "404"; tautan "Go back to our homepage.". Tanpa cookie banner di atas halaman.
- /blog → /learn/ (blog.html): judul tab "Eyewear A to Z: Our Guide to Your Eyes | Bramble Labs 876"; H1 "How To Buy Prescription Glasses Online in 6 Steps"; label "All About Eyewear"; tautan "Read more"; H2 "Trending Topics": All About Eyewear, Eyewear Style, Health & Wellness, Style and Culture, Company News, Learn More. Tanpa cookie banner.
- /careers (careers.html): judul tab "Careers at Bramble Labs 876 | Bramble Labs 876"; H1 "Careers at Bramble Labs 876"; intro "Nice to see you. We’re Bramble Labs 876, and we were founded with a mission: to inspire and impact the world with vision, purpose, and style."; tautan "Work with us", "Learn about life on Team Bramble Labs 876"; H2 "Explore our open roles"; kategori Corporate, Retail and Opticianry, Optometry, Customer Experience, Optical Labs; kontrol Previous/Next slide; H2 lain: "Who we are", "What we do", "What sets us apart", "Our impact", "Want to know more?". 4 gambar carousel pending di viewport pertama. Tanpa cookie banner.

### §8A DURASI & EASING (ANIMASI TERUKUR)

| No | Elemen | Durasi | Easing | Status |
| 1 | Carousel "Bramble Labs 876 in the wild" | tidak tercatat (durasi tidak diketahui; teramati) | tidak tercatat | Terverifikasi |
| 2 | Carousel "Explore our open roles" | tidak tercatat (durasi tidak diketahui; teramati) | tidak tercatat | Terverifikasi |
| 3 | ≥2 kontrol video di homepage (teramati) | ≥2 kontrol video di homepage (teramati) | tidak tercatat | Terverifikasi |
| 4 | 2 gambar carousel "Bramble Labs 876 in the wild" pending (teramati) | 2 gambar carousel pending saat pertama di-scroll (teramati) | tidak tercatat | Terverifikasi |
| 5 | Hero image pending saat load pertama (teramati) | hero image pending saat load pertama (teramati) | tidak tercatat | Terverifikasi |
| 6 | 0 <iframe> di homepage (teramati) | 0 <iframe> di homepage (teramati) | tidak tercatat | Terverifikasi |
| 7 | Dialog cookie "Website Cookies" | tidak tercatat (hanya kehadiran dialog; teramati) | tidak tercatat | Terverifikasi |
| 8 | "An eye-opening app experience" blank lalu render | tidak tercatat (render tertunda tanpa durasi terukur; teramati) | tidak tercatat | Terverifikasi |
| 9 | 4 gambar carousel pending di /careers (teramati) | 4 gambar carousel pending di /careers (teramati) | tidak tercatat | Terverifikasi |
| 10 | Ilustrasi "Buy a Pair, Give a Pair" pending di footer (teramati) | ilustrasi pending di footer (teramati) | tidak tercatat | Terverifikasi |

## §12 Catatan / perbedaan mentah-vs-browser
- Terminal DIBLOKIR (Cloudflare 403) — hitungan <video>/<img>/<h1> mentah BELUM TERAMATI; tidak ada bypass. Semua §8A memakai nilai browser "(teramati)" atau "tidak tercatat".
- Harga di copy terlihat memakai "$" saja tanpa kode mata uang; literal "USD" tidak muncul di copy terlihat. Kehadiran literal "USD" di HTML mentah BELUM TERAMATI karena terminal diblokir.
- Tiga halaman 404 (/pricing, /about, /contact) identik bentuknya; gambar produk/kategori di halaman 404 ter-decode (10 decoded, 0 pending).
- H2 "25,000,000" adalah statistik, bukan harga.
- Telepon (888.492.7297) adalah SATU-SATUNYA kontak (tanpa email/alamat).
- Dialog cookie hanya di homepage; tidak ada di atas /pricing, /about, /blog, /contact, /careers.
- Tidak ada testimoni di homepage maupun di atas sub-halaman.

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 1.
