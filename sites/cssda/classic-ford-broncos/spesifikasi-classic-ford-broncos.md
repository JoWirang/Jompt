# Spesifikasi — Northbound Studio (batch 240, #1199)

Situs: https://northboundstudio.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## §1 Ringkasan
- Homepage: https://northboundstudio.example → https://northboundstudio.example (redirect ke www). Judul: "Custom Vintage 1966-1977 Bronco Restorations for sale – Northbound Studio (CFB)".
- Modal pop-up newsletter di pemuatan pertama ("Sign up to receive our newsletter."), modal formulir lead BERBEDA setelah reload saat scroll pertama ("Interested in a Northbound Studio Bronco?") — keduanya di tengah, tidak pernah ditutup, scrolling MACET, footer tidak pernah tercapai, homepage di bawah hero HANYA listing-only.
- Header fixed/sticky: BUY NOW, BUILD YOURS, ARCHIVE, DAYS, MORE, logo script CFB, CALL CFB, SEARCH, CART.
- H1 "Northbound Studio (CFB)" listing-only, TIDAK terlihat.
- Produk listing-only dengan harga: "1967 Biscuit" $259k, "1973 St Tropez" $249k, "1969 The Gulch" $239k, "1974 Marlin" $299k, "1966 Alpenglow" $249k, "1972 Malibu Sunset" $249k, "The EV" $389k; item CFB Shop "COMING SOON" tanpa harga.
- TIDAK ADA testimoni.
- Footer (dari halaman 404/kontak): "Built for a Life, Well-Driven", "Designed & Crafted in Powell, Ohio", "© 2026 Northbound Studio (CFB)", TIDAK ADA tel/email/alamat.
- 0 video, 0 iframe di listing homepage; 2 video, 0 iframe di HTML mentah.
- /pricing /about /blog /careers 404 (H1 "Page not found" SEEN); /contact → /pages/contact (H1 "Contact" SEEN).

## §2 Struktur halaman
- `index.html` — homepage (header sticky + hero foto Bronco + H1 listing-only + 2 modal + "Life, Well-Driven" + "Buy Now" + "Build Your Bronco" + "400+ Builds" + "CFB Days" + "The EV" + "CFB Shop" + "About CFB" + footer).
- `pricing.html` — halaman 404 (H1 "Page not found" SEEN + "Discover something new" + 4 produk $0.00).
- `about.html` — halaman 404 (sama seperti /pricing).
- `blog.html` — halaman 404 (sama seperti /pricing).
- `contact.html` — /pages/contact (H1 "Contact" SEEN + formulir Name/Email/Phone/Comment + footer dengan kolom BUILDS, ABOUT, SHOP, LEGAL).
- `careers.html` — halaman 404 (sama seperti /pricing).
- `style.css` — gaya (tinta #121212, peach #e49070; Nunito Sans + Frank Ruhl Libre; token terukur dari terminal).
- `script.js` — catatan + modal sengaja tidak ditutup.

## §3 Homepage
- Atas (SEEN): foto hero layar penuh berupa Bronco vintage biru muda dengan papan selancar di atap, diparkir di tepi laut, dengan pasir di latar depan dan rumput buram di tepi kiri. Header di atasnya: BUY NOW, BUILD YOURS, ARCHIVE, DAYS, MORE di kiri, logo script CFB di tengah, dan CALL CFB, SEARCH, CART di kanan. Tidak ada teks headline yang terlihat di atas hero di screenshot mana pun.
- H1: "Northbound Studio (CFB)" — listing-only, TIDAK terlihat. Di HTML mentah: `<h1 class="visually-hidden">Northbound Studio (CFB)</h1>`.
- Sub-copy (diringkas, listing-only): situs menyajikan Bronco asli 1966–1977 sebagai kendaraan untuk hidup yang dijalani dengan baik, bukan sekadar soal tenaga kuda; situs menawarkan Bronco siap pakai untuk dijual, Bronco Builder kustom, lebih dari 400 build tanpa ada dua yang sama, acara "CFB Days", Bronco listrik, toko merchandise, dan bagian About yang mengutip John F. Kennedy tentang melakukan sesuatu karena sulit.
- Heading dalam urutan halaman, semuanya listing-only: H1 "Northbound Studio (CFB)"; H2 "Life, Well-Driven"; H2 "Buy Now"; H3 "1967 Biscuit $259k"; H3 "1973 St Tropez $249k"; H3 "1969 The Gulch $239k"; H2 "Build Your Bronco"; H2 "400+ Builds"; H2 "CFB Days"; H2 "The EV $389k"; H3 "CFB Shop"; H3 "Regularly Imitated, Never Duplicated"; H2 "About CFB"; H2 "Life, Well-Driven" (kemunculan kedua, dengan bagian Kennedy).
- Produk (listing-only): Buy Now — "1967 Biscuit" $259k; "1973 St Tropez" $249k; "1969 The Gulch" $239k; "1974 Marlin" $299k; "1966 Alpenglow" $249k; "1972 Malibu Sunset" $249k; "The EV" $389k. CFB Shop — "CFB Hoodie Bone", "CFB Tee Bone", "Alabama Hills Limited Edition Print", "CFB + LL Bean Boat and Tote", "CFB Snapback Bone", "CFB + Vice Golfball Black", "CFB Mug Bone", "CFB + Filson Hat Bone", "CFB Sticker Pack" — semuanya bertanda "COMING SOON" tanpa harga.
- Modal 1 (pemuatan pertama): "Sign up to receive our newsletter." / "Receive exclusive deals, promotions, and more, when you sign up for our email list." / "Your Email" / "Sign up" / "No, thanks". Gambarnya, di listing, adalah Bronco hard-top hijau dengan panel kayu di jalan dekat pantai.
- Modal 2 (setelah reload, scroll pertama): "Interested in a Northbound Studio Bronco?" / "Let's make your dream a reality." Field formulirnya, di listing, adalah First Name, Last Name, Phone Number, Email, "When are you looking to build a Bronco?", Message, checkbox "I consent to receive marketing emails from Northbound Studio.", dan "SUBMIT".
- Tidak ada banner cookie, sign-in wall, atau bot check yang terlihat di halaman mana pun.

## §4 Sub-halaman
- /pricing — H1 "Page not found" — SEEN. Salinan atas: "The link may be incorrect, or the page has been removed.", dengan tombol "CONTINUE SHOPPING" dan "Discover something new" di bawahnya, menampilkan empat produk (CFB Hoodie Bone; Alabama Hills Limited Edition Print; CFB + LL Bean Boat and Tote; CFB + Vice Golfball Black), masing-masing terdaftar $0.00 sale / $0.00 regular hanya di listing. Judul: "404 Not Found – Northbound Studio (CFB)".
- /about — H1 "Page not found" — SEEN. Salinan atas dan bagian "Discover something new" yang sama seperti /pricing. Tidak ada konten About yang ditampilkan. Judul: "404 Not Found – Northbound Studio (CFB)".
- /blog — H1 "Page not found" — SEEN. Sama seperti /pricing. Tidak ada konten blog. Judul: "404 Not Found – Northbound Studio (CFB)".
- /contact — H1 "Contact" — SEEN. Salinan atas: "Have a question about our builds, or want to start your own? Fill out the form below and we'll be in touch soon!" Field formulir di listing: Name, Email, Phone, Comment, dan "SUBMIT". Footer sebagian terlihat di bawah halaman pendek ini, dengan kolom BUILDS, ABOUT, SHOP, dan LEGAL. Tidak ada pop-up atau banner. Judul: "Contact Northbound Studio (CFB) | Start Your Build".
- /careers — H1 "Page not found" — SEEN. Sama seperti /pricing. Tidak ada konten careers. Judul: "404 Not Found – Northbound Studio (CFB)".

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 2 di HTML mentah (hero desktop + mobile, playsinline muted loop, preload none, poster). Iframe: 0 di listing; 0 di HTML mentah. Gambar: 28 `<img>` di HTML mentah; browser: 3 gambar HTML terdekod di homepage, 0 pending, 0 tidak tersedia.
- Animasi teramati: tidak ada. Foto hero dan kedua pop-up statis di seluruh screenshot berurutan. Tidak ada autoplay, gerakan, atau animasi yang teramati; tidak ada durasi yang ditebak.
- Kegagalan: tidak ada di viewport atas — gambar hero dan pop-up dimuat. Bagian homepage bawah tidak terlihat, sehingga pemuatannya tidak dapat diverifikasi. Pada percobaan /pricing pertama, empat gambar produk di bawah lipatan dilaporkan pending saat disampel, lalu terdekod (5 terdekod, 0 pending) pada retry.
- Varian setelah reload: pemuatan pertama menampilkan pop-up newsletter; setelah satu reload, screenshot atas awalnya tidak menampilkan pop-up, lalu percobaan scroll pertama menghasilkan pop-up formulir lead yang berbeda.

## §6 Warna dan tipografi (terukur dari terminal)
- Warna token: tinta #121212; peach #e49070 (5×); abu #e5e5e5 / #dbdbdb / #d9d9d9; biru #1990c6 (Shopify).
- Font: "Nunito Sans", sans-serif (body/accent) + "Frank Ruhl Libre" (judul).

## §7 Animasi — ringkasan
- Keyframes di CSS (56, tema Shopify): acceleratedCheckoutLoadingSkeleton, account-drawer-slide-in/out, arrowsSlideIn, backdropFilter, cart-contents-new/old, cart-drawer-primary-action-text, cart-page-content-old, content-slide, detect-scroll, dialogZoom, elementSlideInBottom/Top, elementSlideOutBottom/Top, fade-in/out, fadeIn, fadeInUp, fadeOut, fadeSlideIn, grow, marquee-motion, menu-drawer-nav-open/subnav-open, modalSlideInTop/OutTop, move-and-fade, removeButtonClickedIconTop, removeRow, scrollEnd/Start, search-element-*, shopify-dash, shopify-rotator, slide-reveal, slideInTopViewTransition, text-shimmer, thumbnail-selected, thumbnailsSlideIn/Out*, travel-scale/x/y.
- Durasi terukur: --animation-speed: .24s; --animation-speed-medium: 0.15s; --animation-speed-fast: 0.0625s; --hover-transition-duration: .25s; fadeIn .4s var(--animation-timing-fade-in) both; fadeSlideIn .3s var(--animation-timing-fade-in) both; fade-out .08s linear forwards; modalSlideInTop/OutTop var(--animation-speed); shopify-dash 1.4s ease-in-out infinite; shopify-rotator 1.4s linear infinite; scrollStart/scrollEnd 1s linear both.
- Easing: --animation-easing: ease-in-out; --animation-timing-fade-in: cubic-bezier(0.16,1,0.3,1); ease 57×, ease-out 29×, ease-in-out 13× di CSS.
- prefers-reduced-motion: ADA (22 penyebutan di CSS).
- Header: `<header-component sticky="scroll-up">` + `.header-section{position:relative}` + `.header-section:has(>#header-component[sticky=scroll-up][data-sticky-state=active]){position:sticky;top:-1px}`.
- Teks kedua modal TIDAK ADA di HTML mentah (di-inject via JS/aplikasi).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Header tetap di atas (position:sticky) | position:sticky, top:-1px (terverifikasi di CSS; header-component sticky="scroll-up") | tidak berlaku (header tetap, tanpa gerakan animasi) | Terverifikasi |
| 2 | Modal pop-up di tengah + scrolling terkunci (tidak pernah ditutup) | modal tampil terus-menerus + scrolling terkunci (teramati browser) | tidak berlaku (modal tetap, tanpa gerakan animasi) | Terverifikasi |
| 3 | 2 `<video>` hero di HTML mentah (desktop + mobile, playsinline muted loop, preload none) | video muted loop (terverifikasi di HTML mentah) | tidak berlaku (video diputar otomatis) | Terverifikasi |
| 4 | Konten memudar/masuk (fadeIn, fadeSlideIn) | 0,4 detik / 0,3 detik (terverifikasi di CSS) | cubic-bezier(0.16,1,0.3,1) (var(--animation-timing-fade-in), terverifikasi di CSS) | Terverifikasi |
| 5 | Transisi umum (tersering di CSS) | 0,2 detik (background .2s ease-in-out, terverifikasi di CSS) | ease-in-out | Terverifikasi |
| 6 | Marquee (marquee-motion) | tidak tercatat (var(--marquee-speed) tidak terdefinisi di CSS; tidak ada marquee teramati di browser) | tidak tercatat | Belum terverifikasi |
| 7 | prefers-reduced-motion di CSS | ADA (22 penyebutan di CSS) | tidak berlaku (animasi hanya saat motion diizinkan) | Terverifikasi |
| 8 | Tidak ada gerakan lain teramati | tidak ada gerakan teramati (teramati browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 9 | 0 `<iframe>` di HTML mentah | tidak tercatat (hitungan iframe bukan elemen timing) | tidak tercatat | Belum terverifikasi |
| 10 | Indikator loading Shopify (shopify-dash / shopify-rotator) | 1,4 detik (terverifikasi di CSS) | ease-in-out / linear | Terverifikasi |

§8A counts: V=8, B=2, X=0. Filled: 16/20.

## §9 Media
- Video: 0 di listing; 2 di HTML mentah (hero desktop + mobile, playsinline muted loop, preload none). Iframe: 0 di listing; 0 di HTML mentah. Gambar: 28 `<img>` di HTML mentah.
- Homepage di bawah hero tidak dapat diamati secara visual sama sekali: modal pop-up memblokir scrolling.

## §10 Testimoni
- Tidak ada nama testimoni homepage dan tidak ada teks testimoni; tidak ada nama testimoni yang ditemukan di listing atau tampilan teks homepage.

## §11 Harga
- Produk Buy Now (listing-only): "1967 Biscuit" $259k; "1973 St Tropez" $249k; "1969 The Gulch" $239k; "1974 Marlin" $299k; "1966 Alpenglow" $249k; "1972 Malibu Sunset" $249k; "The EV" $389k. Item CFB Shop "COMING SOON" tanpa harga. Produk halaman 404: $0.00 sale / $0.00 regular (listing-only). Harga dengan simbol "$" ditulis apa adanya; tidak ada literal "USD" di situs ini.

## §12 Perbedaan dan catatan
- H1 mentah ×1: `<h1 class="visually-hidden">Northbound Studio (CFB)</h1>` — sama dengan listing browser (H1 listing-only).
- Raw vs browser — video: 2 `<video>` di HTML mentah (hero desktop + mobile) vs 0 di listing browser — dibangun sebagai panel video berlabel, bukan elemen `<video>`.
- Raw vs browser — harga produk ("1967 Biscuit" $259k dst.) tidak ada di HTML mentah (di-render JS); harga tetap dibangun mengikuti listing browser.
- Raw vs browser — teks kedua modal tidak ada di HTML mentah (di-inject via JS/aplikasi); modal dibangun mengikuti observasi browser, dengan tombol yang tidak melakukan apa pun.
- Raw vs browser — header: `sticky="scroll-up"` di HTML mentah + aturan sticky di CSS; build memakai position:sticky mengikuti observasi browser.
- Homepage di bawah hero hanya listing-only — build menampilkan bagian-bagian itu dari listing, dengan panel catatan.
- Tidak ada literal "USD" di situs ini.
