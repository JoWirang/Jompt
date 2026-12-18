# Spesifikasi — Nori Pantry West (batch 230, #1147)

Situs: https://noripantrywest.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Homepage: bar pengumuman hijau sage "Black Friday 15% Off", timer hitung mundur "Ends November 30, 2026 at 11:59 pm" (terlihat berjalan, mis. "1 DAY 16 HOUR 25 MIN"), "United Kingdom (GBP£)" kanan atas. Header putih: ikon pencarian kiri, logo lingkaran anyaman di tengah di atas "Nori Pantry West", ikon akun dan tas kanan. Nav: "Upholstery Fabric", "Curtain Fabric", "Accessories & Linings", "By Brand", "By Style", "By Colour", "Made to Measure", "Sale Fabrics".
- Hero: foto gelap tirai herringbone abu-abu kiri dan hydrangea putih kanan; baris kecil "EXCLUDING LINEN UPHOLSTERY & M2M"; H2 "Black Friday Sale 15% off Site Wide"; "USE CODE - BLACKFRIDAY15"; tombol putih "UPHOLSTERY FABRICS" dan "CURTAIN FABRICS". Ujung kanan H2 sebagian tertutup modal newsletter.
- H1 adalah teks gambar logo, listing-only: "Nori Pantry West Curtain and Upholstery Fabrics" (logo yang terlihat membaca "Nori Pantry West").
- Modal newsletter muncul dan tidak ditutup: H2 "CODE NEWSLETTER10", salinan "Sign Up To Our Newsletter To Stay Up To Date With All The Latest Discounts And Designs & Recieve 10% Off Your First Order", "*Excluding made to measure orders*", kolom "Your email", tombol "SUBSCRIBE", tombol "Close", tautan Facepage/Picturegram. Modal menutupi sekitar sepertiga kanan viewport dan menggelapkan halaman. Tombol "Chat" di kanan bawah setiap halaman.
- Scrolling MACET: PageDown berulang dan aksi scroll tidak pernah menggerakkan viewport di bawah atas homepage; semua konten di bawah hero listing-only.
- Best Sellers 20 nama tercantum (laporan menyebut 19 item), harga "From" per meter (£4.95–£21.95); Popular Fabric Categories 4 item (£16.95–£19.95). Blog posts 3 artikel (4 Agu / 28 Jul / 21 Jul 2026).
- Footer: grup Information / Customer Service / Get Help; email hello@noripantrywest.example; telepon 0300 000 0002; "Nori Pantry West Chat App:" 07000000003 (tautan di balik nomor itu tel:07000000004 — tidak cocok, lihat §12); "VAT Number: GB 000000000"; "© 2026"; "Powered by shopkit"; mark pembayaran A-Wallet/G-Wallet/M-Card/MC-Card/S-Wallet/V-Card. TANPA alamat pos.
- /pricing + /careers 404 (H1 "Page not found"). /about → /pages/about-us/ REAL (H1 "About Us", H5s, iframe video host terdaftar tapi kosong di tampilan atas). /blog → /blogs/news REAL (H1 "News", 3 postingan). /contact → /pages/contact REAL (H1 "Contact Us", formulir Name/Email/Message + "SEND").
- Video 0, iframe 0 di listing homepage. Hitung mundur berdetak antar tampilan; kontrol karusel "1 of 3" dan "1 of 4" ada, tetapi tidak ada pergantian slide yang teramati.

## §2 Struktur halaman
- `index.html` — homepage (bar pengumuman + header + hero Black Friday + modal newsletter + bagian listing-only + Best Sellers + kategori + blog posts + footer).
- `pricing.html` — 404 (H1 "Page not found" + "Back to home" + modal newsletter).
- `about.html` — REAL top (H1 "About Us" + H5s + panel iframe video host).
- `blog.html` — REAL top (H1 "News" + 3 artikel).
- `contact.html` — REAL top (H1 "Contact Us" + kontak + formulir + modal newsletter).
- `careers.html` — 404 (H1 "Page not found" + strip logo FCX Fair Fibre Initiative).
- `style.css` — gaya (putih, aksen hijau sage).
- `script.js` — catatan (tanpa interaksi).

## §3 Homepage
- Bar pengumuman: "Black Friday 15% Off"; "Ends November 30, 2026 at 11:59 pm"; "1 DAY 16 HOUR 25 MIN"; "United Kingdom (GBP£)".
- Header: "Search", "Account", "Cart"; logo "Nori Pantry West"; nav 8 item.
- H1 (logo, listing-only): "Nori Pantry West Curtain and Upholstery Fabrics".
- Hero: panel foto; "EXCLUDING LINEN UPHOLSTERY & M2M"; H2 "Black Friday Sale 15% off Site Wide"; "USE CODE - BLACKFRIDAY15"; tombol "UPHOLSTERY FABRICS" / "CURTAIN FABRICS".
- Modal newsletter: H2 "CODE NEWSLETTER10" + salinan + "*Excluding made to measure orders*" + "Your email" + "SUBSCRIBE" + "Close" + Facepage/Picturegram. Tombol "Chat" kanan bawah.
- Listing-only: H2 "IT'S TIME", "Make Christmas Magical", "Festive Fabrics Available", "FROM COTTON PRINTS TO CRIB5 VELVETS", "Exclusive Designs At Nori Pantry West", "All Your Fabric Needs At Nori Pantry West" (slide karusel); "CUSTOMER REVIEW" (blok review tanpa nama — teks tidak dikutip); "BROWSE HERE", "SHOP NOW", "SEE HERE"; "MAKE YOUR HOUSE A HOME"; "This seasons must-have designs."; "CUSTOMER FAVOURITE".
- H2 "Curtain Fabric", "Upholstery Fabric", "Made To Measure Fabrics", "Curtains, Blind and Upholstery Sundries"; "4 WEEK LEAD TIME"; "CONTACT US FOR A QUOTE"; "BROWSE THE FULL CURTAIN FABRIC RANGE"; "BROWSE THE FULL UPHOLSTERY FABRIC RANGE".
- H2 "Our Best Sellers" + 20 kartu H3 dengan harga "From" (£4.95–£21.95) + "BUY CURTAIN WEIGHT" / "BUY UPHOLSTERY WEIGHT".
- H2 "Need Made To Measure Curtains?", "Green Fabric", "Blue Fabric", "Multicoloured Fabric", "Pink Fabric", "Popular Fabric Categories" + 4 kartu (£16.95–£19.95); H2 "Need some Inspiration?", "Watercolour Leaves" + "SHOP THE DESIGN"; H2 "Help For Made To Measure Orders" ("HELPFUL BLOG POST", "CALCULATING A MADE TO MEASURE HELP"); H2 "Designs Printed For Upholstery and Curtain Projects" + H3 "Zebra Print Velvet Fabric", "Hares Curtain Fabric", "Snowbell Linen Curtain Fabric".
- H2 "Blog posts" + 3 kartu H3 (4 Agu / 28 Jul / 21 Jul 2026) + "READ MORE".
- Footer: 3 grup tautan; email/telepon/ChatApp; "VAT Number: GB 000000000"; mark pembayaran; "© 2026"; "Powered by shopkit".

## §4 Sub-halaman
- /pricing: 404 — H1 "Page not found", "Sorry, the page you requested does not exist.", "Back to home". Header, bar pengumuman, dan footer sama dengan homepage; modal newsletter juga muncul. Tab title "404 Not Found – Nori Pantry West".
- /about → /pages/about-us/: REAL — H1 "About Us", H5 "All About Nori Pantry West!", "Nori Pantry West Fabrics History", "What we do", "Our passion for customer service". Ringkasan: perusahaan keluarga yang menjual kain upholstery, kain tirai, dan perlengkapan, bekerja langsung dengan pabrik kain dan penenun di UK dan Eropa, sekarang beroperasi Nori Pantry West. Iframe "video host video player" terdaftar di halaman, di bawah paragraf History; di screenshot area itu tampak ruang putih kosong. Email hello@noripantrywest.example diberikan dalam teks. Tab title "About Us – Nori Pantry West".
- /blog → /blogs/news/: REAL — H1 "News", kontrol "Filter by" dan "Share" ("Post on Chirp", "Share on Facepage", "News RSS"). 3 postingan teratas: "Soil and Stain Resistant Fabric Treatment Explained" (August 4, 2026, "—Nori Pantry West"), "Best Curtain Fabric Patterns: Floral, Stripe, Leaf and Art Deco" (July 28, 2026), "Linen Curtain Fabric vs Cotton Fabric: Which Is Best?" (July 21, 2026), masing-masing "READ MORE". Tab title "News – Nori Pantry West".
- /contact → /pages/contact/: REAL — H1 "Contact Us", "Nori Pantry West would love to hear from you! We will get back as soon as we can.", H2 "Contact us", "Nori Pantry West Chat App:" 07000000003, "Email Address:" hello@noripantrywest.example, "Phone Number :" 0300 000 0002, formulir "Name"/"Email"/"Message" + "SEND" (tidak diisi). Modal newsletter menutupi sisi kanan formulir. Tab title "Contact Us – Nori Pantry West".
- /careers: 404 — H1 "Page not found", "Sorry, the page you requested does not exist.", "Back to home". Header dan footer sama; strip berulang logo "FCX Fair Fibre Initiative" dan "Nori Pantry West" di atas footer. Tab title "404 Not Found – Nori Pantry West".

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 mentah. Iframe: 0 di listing homepage; 0 mentah (iframe video host hanya di /about, terdaftar di halaman).
- Gambar mentah: 1.039 `<img>`.
- Animasi terukur (terminal): shopkit-rotator 1.4s linear infinite; shopkit-dash 1.4s ease-in-out infinite; atc-tick-activated 2s linear; clock-pulse 2s ease-out infinite; galleryViewerSpinner 1s linear infinite; hotspot-pulse cubic-bezier(.21,.16,.48,1) 3.5s infinite; rvw-spin 0.8s infinite linear; loadingSpinner 1s linear infinite; marquee var(--duration) linear infinite; skeleton 4s ease infinite.
- Hitung mundur Black Friday berdetak antar tampilan (detik dan menit); kontrol karusel "1 of 3" dan "1 of 4" ada, tidak ada pergantian slide yang teramati; hero tetap di slide Black Friday.
- Logo/hero sempat dilaporkan tidak tersedia saat load/reload (sementara), lalu terdekod.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: "Rounded Sans", Grotesk, System Sans.
- Warna: latar #fff; teks #000 / #333333; abu-abu #eee / #ddd / #ccc / #555 / #666; ungu muda #a89cc8.
- `prefers-reduced-motion`: ADA (3 aturan).

## §7 Animasi — ringkasan
- Keyframes: acceleratedCheckoutLoadingSkeleton, atc-tick-activated, circleTimer, clock-pulse, galleryViewerSpinner, hotspot-pulse, loadingSpinner, marquee, reveal, shopkit-dash, shopkit-rotator.
- Durasi terukur: shopkit-rotator 1.4s; shopkit-dash 1.4s; atc-tick-activated 2s; clock-pulse 2s; galleryViewerSpinner 1s; hotspot-pulse 3.5s; rvw-spin 0.8s; loadingSpinner 1s; skeleton 4s.
- Transisi: .1s/.2s/.3s ease; .35s cubic-bezier(.55,.03,.37,.96) / cubic-bezier(0,0,.2,1); 250ms ease-out; all 1s cubic-bezier(0,0,.09,.97).
- Loader: TIDAK ADA elemen loader di HTML mentah.
- `prefers-reduced-motion`: ADA (3 aturan).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Animasi shopkit-rotator | 1,4 detik | linear | Terverifikasi |
| 2 | Animasi shopkit-dash | 1,4 detik | ease-in-out | Terverifikasi |
| 3 | Animasi clock-pulse (hitung mundur) | 2 detik | ease-out | Terverifikasi |
| 4 | Animasi loadingSpinner | 1 detik | linear | Terverifikasi |
| 5 | Animasi hotspot-pulse | 3,5 detik | cubic-bezier(.21, .16, .48, 1) | Terverifikasi |
| 6 | Transisi all | 0,3 detik | ease | Terverifikasi |
| 7 | Tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | Terverifikasi |
| 8 | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | Terverifikasi |
| 9 | ADA `prefers-reduced-motion` di CSS (3 aturan) | ADA (3 aturan) | ADA (3 aturan) | Terverifikasi |
| 10 | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 18/20.

## §9 Media
- Video: 0 di listing; 0 mentah. Iframe: 0 di listing homepage; 0 mentah. Gambar mentah: 1.039 `<img>`.

## §10 Testimoni
- Satu blok customer-review di listing halaman, tanpa nama; teks kutipan TIDAK dikutip — quote text not verified.

## §11 Harga
- Best Sellers 20 nama tercantum (laporan menyebut 19 item), harga "From" per meter: £4.95–£21.95 (listing-only). Popular Fabric Categories 4 item: £16.95–£19.95 (listing-only). "Black Friday 15% Off" (kode BLACKFRIDAY15). Tidak ada harga lain yang teramati.

## §12 Catatan dan perbedaan
- **Raw HTML (terminal):** homepage 1.844.626 byte; H1 ×1 (gambar logo, alt "Nori Pantry West Curtain and Upholstery Fabrics" — cocok dengan listing); H2 ×22; 0 `<video>`; 0 `<iframe>`; 1.039 `<img>`; title mentah "Curtain & Upholstery Fabric by the Metre | Nori Pantry West" (cocok dengan tab title browser). CSS 9 file (371.556 karakter).
- **Ketidaksesuaian nomor ChatApp:** nomor yang ditampilkan "07000000003" menaut ke tel:07000000004 — build memakai nomor yang ditampilkan.
- **Gambar sementara tidak tersedia:** logo/hero sempat dilaporkan tidak tersedia saat load/reload, lalu terdekod (sementara, bukan kegagalan persisten).
- **Area video host /about kosong:** iframe video host terdaftar di /about tetapi area di bawah teks tampak ruang putih kosong di tampilan atas.
- **Slide karusel:** heading "IT'S TIME" sampai "All Your Fabric Needs At Nori Pantry West" muncul di teks halaman tetapi tidak ada di listing halaman yang lebih akhir — konsisten dengan slide karusel.
- **Tab title:** homepage "Curtain & Upholstery Fabric by the Metre | Nori Pantry West"; /pricing, /careers "404 Not Found – Nori Pantry West"; /about "About Us – Nori Pantry West"; /blog "News – Nori Pantry West"; /contact "Contact Us – Nori Pantry West".
- **Jumlah Best Sellers:** laporan menyebut 19 item tetapi mencantumkan 20 nama produk dengan harga — build memakai ke-20 nama yang tercantum.
- **Redirect:** /about → /pages/about-us/; /blog → /blogs/news/; /contact → /pages/contact/.
- **§8A counts:** V=10, B=0, X=0. Filled: 18/20.
