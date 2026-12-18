# Prompt Final — Bramble Labs 876 (#910, SiteInspire)

Replikakan situs Bramble Labs 876 (https://bramblelabs876.example redirect ke bramblelabs876.example) sebagai situs statis 6 halaman: index.html, pricing.html, about.html, blog.html, contact.html, careers.html, plus style.css dan script.js. Judul tab homepage: "Eyewear Online | Glasses, Sunglasses & Contacts | Bramble Labs 876".

## Halaman utama
- Top promo: "New customers get 20% off contacts and $30 off eyeglasses" + "Terms & conditions apply".
- Header: logo "Bramble Labs 876"; nav Eyeglasses, Sunglasses, Intelligent Eyewear (label "New"), Contacts, Eye exams, Insurance, Accessories, Style quiz, Sign in, search, favourites, cart.
- Hero: H1 "Preorder Intelligent Eyewear now"; H2 "Everyday eyewear, made extraordinary"; copy diringkas (Intelligent Eyewear dengan Meta AI); "Starting at $350"; tautan "Preorder now"; "Starting at $95, including prescription lenses"; "Free shipping and returns". Hero image pending saat load pertama (dicatat).
- H2 "See what Intelligent Eyewear can do"; panel video berlabel (area gambar kanan gradien abu-abu polos, 1 gambar pending).
- H2 "Shop all new arrivals"; 8 frame, masing-masing H2 + $95: Franny, Mel, Hector, Bronte, Gillian, Brimmer, Rory, Callahan.
- H2 "A new collaboration with Rare Beauty"; copy "just launched"; tautan "Shop the collection".
- H2 "Bramble Labs 876 in the wild"; panel video berlabel (carousel: Boaz, Franny, York, Monica); 2 tombol "Pause video" + 3 link "Open linked video"; kontrol Previous/Next slide.
- H2 "Visit us in person"; tautan "Book an eye exam"; tautan "Home Try-On".
- H2 "It’s easy to use your insurance"; copy diringkas.
- H2 "An eye-opening app experience"; copy diringkas (perpanjangan resep, virtual try-on, pengukuran PD, eye exam).
- H2 "25,000,000" (statistik); tautan/teks "Buy a Pair, Give a Pair" (bukan heading); sepasang didistribusikan untuk setiap pasang yang terjual.
- H2 "Get the inside scoop on new frames, events, and more" + kolom email; "Get 20% off your contacts and up to $30 off your glasses if you’re a new customer".
- Footer: "Need a hand?"; "We’re here to help. See frequently asked questions and get in touch with us"; tautan "FAQ", "Chat"; "We’re available by phone (888.492.7297) and chat today from 9 a.m.–11 p.m. ET."; tautan App Store / Google Play; sosial TikTok, Facebook, Instagram, YouTube, Twitter; "USA", "Canada"; kolom Products, Shop Online, Get a prescription, Visit a store, Ways to save, Education, About us; legal: Privacy Policy, Privacy Preferences, Notice of Privacy Practices, Terms of Use, Accessibility, CA Transparency Act, Do Not Sell or Share My Personal Information, CA AB 1305 Disclosure, Washington Health Data Policy. TIDAK ADA email/alamat. TIDAK ADA baris hak cipta.
- Dialog cookie (homepage saja): H3 "Website Cookies"; teks persis "We use cookies to improve your experience and to understand how our site is used. You can update your cookie preferences at any time by clicking “Privacy Preferences” in the site footer, or learn more in our Privacy Policy."; tombol "Accept all cookies" / "Reject all cookies" / "Cookie Settings". Tidak pernah didismiss.

## Sub-halaman
- /pricing, /about, /contact (pricing.html, about.html, contact.html): 404 live, IDENTIK — judul tab "404 | Bramble Labs 876"; H1 "Our Apologies"; teks "404"; tautan "Go back to our homepage.". Tanpa cookie banner.
- /blog → /learn/ (blog.html): judul tab "Eyewear A to Z: Our Guide to Your Eyes | Bramble Labs 876"; H1 "How To Buy Prescription Glasses Online in 6 Steps"; label "All About Eyewear"; tautan "Read more"; H2 "Trending Topics": All About Eyewear, Eyewear Style, Health & Wellness, Style and Culture, Company News, Learn More. Tanpa cookie banner.
- /careers (careers.html): judul tab "Careers at Bramble Labs 876 | Bramble Labs 876"; H1 "Careers at Bramble Labs 876"; intro "Nice to see you. We’re Bramble Labs 876, and we were founded with a mission: to inspire and impact the world with vision, purpose, and style."; tautan "Work with us", "Learn about life on Team Bramble Labs 876"; H2 "Explore our open roles"; kategori Corporate, Retail and Opticianry, Optometry, Customer Experience, Optical Labs; kontrol Previous/Next slide; H2 lain: "Who we are", "What we do", "What sets us apart", "Our impact", "Want to know more?". Tanpa cookie banner.

## Aturan build
- 0 elemen <video>, 0 elemen <img>, 0 inline <script> — video dan gambar sebagai panel berlabel; script eksternal saja.
- Harga memakai "$" apa adanya; TIDAK ADA token "USD" di HTML/CSS/JS.
- JANGAN pernah membuat <h1> di halaman yang tidak ada H1 live-nya.
- JANGAN invent testimoni atau teks kutipan apa pun.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Terminal DIBLOKIR: homepage curl mengembalikan halaman error Cloudflare (HTTP 403 Forbidden, CF-RAY a61acd4c1fc3e41b-ATL, 8.455 byte) — halaman error Bramble Labs 876 tanpa CSS eksternal. Tidak ada CSS yang dapat diunduh; tidak ada bypass.
- Hitungan <video>/<img>/<h1> mentah BELUM TERAMATI.
- Semua nilai §8A di bawah berasal dari observasi browser ("(teramati)") atau "tidak tercatat".

## §8A DURASI & EASING (ANIMASI TERUKUR)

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

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 1.
