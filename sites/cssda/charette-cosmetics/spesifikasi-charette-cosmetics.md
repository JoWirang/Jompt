# Spesifikasi — Solstice Works North (batch 235, #1175)

Situs: https://solsticeworksnorth.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## §1 Ringkasan
- Homepage: https://solsticeworksnorth.example — tanpa redirect — "Top-Rated Med Spa | Solstice Works North | ATL, Dallas, Miami".
- TIDAK ada banner cookie, modal, pop-up, sign-in wall, atau bot check di homepage atau kelima sub-halaman mana pun.
- Satu-satunya banner atas: bar promo emas "UP TO 70% OFF PRODUCTS", "Shop our limited-time product sale. While supplies last.", tautan "SHOP THE SALE". Bar berada di paling atas saat dimuat dan menghilang saat scroll; tidak tetap menempel.
- Header hitam tetap menempel di setiap posisi scroll: logo "Solstice Works North", "ABOUT US", "BEFORE & AFTER", "TREATMENTS", "MEMBERSHIP", "PAYMENT PLANS", "RESOURCES", "(770) 821-6856", "SHOP NOW".
- Hero: potret hitam-putih seorang wanita di kanan; kiri H2 "TRANSFORM YOUR SKIN", lalu H1 "WORLD'S HIGHEST RATED #1 PREMIER CELEBRITY MEDICAL SPA" SEEN di viewport saat dimuat, setelah Home, dan setelah reload. Di bawahnya salinan diringkas (undangan merasakan spa di Atlanta, Dallas, Miami), tombol "CONTACT US" dan "(770) 821-6856", tautan "READ MORE". Tiga alamat lokasi tercantum di bawah hero.
- TIDAK ada nama atau harga produk yang teramati di homepage. "DISCOVER OUR MEDICAL-GRADE SKINCARE" hanya menampilkan tombol "←" dan "→" serta area putih kosong — tidak ada kartu produk, nama, atau harga di viewport maupun listing. "SERVICES & PRICING GUIDE" hanya menampilkan tombol "FACE PRICING", "BODY PRICING", "MEN'S PRICING", "INJECTABLES PRICING" — tanpa harga.
- TANPA testimoni (tidak ada bagian testimoni atau nama testimoni di viewport atau listing).
- Footer: email "hello@solsticeworksnorth.example"; telepon "(404) 430-4378" (telepon header "(770) 821-6856"); alamat "201 Allen Rd NE Suite 302 Atlanta, GA 30328", "5445 La Sierra Dr, Suite 425, Dallas, TX 75231", "400 West 41st Street, Suite 201 Miami Beach, FL 33140"; "© 2026 Solstice Works North. All Rights Reserved." di listing.
- Video: 0 di listing. Iframe: 3 di listing (semua embed Google Maps di "OUR LOCATIONS").
- Gerakan teramati browser: strip logo pers berubah posisi antar screenshot; penghitung statistik menghitung naik ("464K" pada pemuatan pertama, "465K" kemudian, "0" untuk keempat statistik segera setelah reload, sebelum menghitung lagi). Tidak ada autoplay video.
- Area kosong: karusel skincare kosong putih tanpa produk; area Instagram "REAL TIME RESULTS" deretan ubin marmer gelap dengan satu ubin putih kosong dan tanpa foto; di "LEARN MORE", area gambar tiga kartu blog pertama putih/kosong. Pemeriksaan gambar browser melaporkan 0 gambar HTML tidak tersedia — ini area kosong visual, bukan gambar rusak yang dilaporkan.
- /pricing dan /careers halaman 404 situs (H1 "OOPS! THAT PAGE CAN’T BE FOUND."); /about redirect ke /about-us/ REAL (H1 "ABOUT US"); /blog redirect ke /blog/ REAL (H1 "THE BLOG"); /contact redirect ke /contact-us/ REAL (H1 "CONTACT DETAILS").

## §2 Struktur halaman
- `index.html` — homepage (bar promo emas + header hitam + hero H1 SEEN + strip logo pers + "WELCOME TO Solstice Works North" + sale + kuis + "DID YOU KNOW?" + pencari treatment + "OUR APPROACH" + katalog treatment + "REAL RESULTS" + "REAL TIME RESULTS" + MelanX + panduan harga + skincare + konsultasi + "LEARN MORE" + lokasi + FAQ + footer).
- `pricing.html` — 404 (H1 "OOPS! THAT PAGE CAN’T BE FOUND." + "Search").
- `about.html` — REAL, redirect ke /about-us/ (H1 "ABOUT US" + "MEET OUR TEAM" / "MANAGEMENT" / "PAUL Solstice Works North" / "Owner & Master Aesthetician").
- `blog.html` — REAL, redirect ke /blog/ (H1 "THE BLOG" + H3 "BY Solstice Works North" + filter + 3 postingan pertama).
- `contact.html` — REAL, redirect ke /contact-us/ (H1 "CONTACT DETAILS" + "GET IN TOUCH" + alamat + email + telepon + jam + sosial).
- `careers.html` — 404 yang sama seperti /pricing.
- `style.css` — gaya (emas, hitam, aksen merah #c02b0a; token terukur dari terminal).
- `script.js` — catatan (tanpa interaksi).

## §3 Homepage
- Bar promo emas: "UP TO 70% OFF PRODUCTS", "Shop our limited-time product sale. While supplies last.", "SHOP THE SALE" (menghilang saat scroll).
- Header hitam (tetap menempel): logo "Solstice Works North"; "ABOUT US", "BEFORE & AFTER", "TREATMENTS", "MEMBERSHIP", "PAYMENT PLANS", "RESOURCES"; "(770) 821-6856"; "SHOP NOW".
- Hero: potret hitam-putih wanita di kanan; kiri H2 "TRANSFORM YOUR SKIN" SEEN, H1 "WORLD'S HIGHEST RATED #1 PREMIER CELEBRITY MEDICAL SPA" SEEN; salinan diringkas (undangan merasakan spa di Atlanta, Dallas, Miami); tombol "CONTACT US" dan "(770) 821-6856"; tautan "READ MORE"; tiga alamat lokasi di bawah hero.
- Strip logo pers: "bravo", "BYRDIE", "Forbes", "Medium", "SKIN INC.", "THE AMERICAN REPORTER", "ValiantCEO", "Women's Health", "NEW YOU" (berubah posisi antar screenshot).
- H2 "WELCOME TO Solstice Works North" SEEN; H2 "UP TO 70% OFF PRODUCTS" SEEN; H2 "Solstice Works North SKINCARE QUIZ" SEEN; H2 "DID YOU KNOW?" SEEN; H3 "15+ YEARS EXPERIENCE", "465K INSTAGRAM FOLLOWERS", "1.1M YOUTUBE SUBSCRIBERS", "2M+ SOCIAL FOLLOWERS" SEEN.
- H2 "WHAT IS THE BEST TREATMENT FOR YOU?" SEEN; H3 "SKIN TREATMENTS", "LASERS", "CHEMICAL PEELS", "BODY", "INJECTABLES", "PRP & BEYOND" SEEN.
- H2 "OUR APPROACH" SEEN; H3 "01. THE CONSULTATION", "02. THE SKIN ANALYSIS", "03. THE PLAN" SEEN.
- H2 "TREATMENTS" SEEN; nama treatment (layanan, tanpa harga): "Laser Hair Removal", "Carbon Laser Facial", "IPL Laser Facial", "Celebrity Laser Treatment", "Pico Laser", "CO2 Laser Skin Resurfacing", "Laser Tattoo Removal", "Chemical Peel Level I", "Chemical Peel Level II (MelanX)", "Body Chemical Peel", "Lip Chemical Peels", "Peach Peel", "Private Peel", "TCA Cross Peel", "Dermaplaning", "DiamondGlow Facial", "SkinPen Microneedling", "Morpheus8 RF Microneedling", "Platelet Rich Plasma (PRP) Injections", "RF Microneedling", "Salmon DNA Treament" [ejaan seperti yang ditampilkan], "Self-Care Facials", "BOTOX® Cosmetic Injections", "Dermal & Injectable Fillers", "Instant and Liquid BBL", "Kybella Injections", "PRF Injections", "PRP Hair Treatment", "Salmon DNA Injections", "Mole Removal", "Morpheus8 Body RF Microneedling", "(Priapus) P-Shot", "Penis Enlargement", "Physiq Body Sculpting", "Weight Loss Program", "Vaginal Rejuvenation", "Vitamin C, B12, & Glutathione Shots".
- H2 "REAL RESULTS" SEEN; H2 "REAL TIME RESULTS" SEEN; H2 "THE MELANX PEEL" SEEN; H2 "OUR NEW MELANX TRANSFORMATION" SEEN; H2 "SERVICES & PRICING GUIDE" SEEN; H2 "DISCOVER OUR MEDICAL-GRADE SKINCARE" SEEN; H2 "SCHEDULE A CONSULTATION" SEEN; H2 "LEARN MORE" SEEN; H3 judul blog SEEN sebagian; H2 "OUR LOCATIONS" SEEN; H3 "ATLANTA", "DALLAS", "MIAMI" SEEN; H2 "FREQUENTLY ASKED QUESTIONS" SEEN; footer H2 "VISIT OUR SHOP", "FOLLOW US", "OUR LOCATIONS", "CONTACT US", "LASERS", "SKIN TREATMENTS", "CHEMICAL PEELS", "BODY", "INJECTABLES" SEEN; H2 "Sitemap" listing-only.
- Kartu blog: "BEST LASER HAIR REMOVAL IN MIAMI: WHAT YOU SHOULD KNOW BEFORE YOUR FIRST SESSION", "BEST BOTOX IN ATLANTA: A CELEBRITY-INSPIRED GUIDE TO AGELESS SKIN", "BEHIND THE ESSENCE OF Solstice Works North", "WHAT'S THE BEST LASER TREATMENT FOR DARK SKIN?".
- Sub-copy diringkas, berurutan: salinan sambutan (personal, berorientasi hasil, teknologi); sale; kuis skincare; statistik "Did you know?"; pencari treatment; pendekatan (konsultasi, analisis kulit, rencana); katalog treatment; hasil before-and-after; feed Instagram; MelanX peel (hiperpigmentasi); panduan harga (tombol kategori saja); skincare; formulir konsultasi; preview blog; lokasi dengan peta; FAQ (booking, downtime, jenis kulit).
- Footer: email "hello@solsticeworksnorth.example"; telepon "(404) 430-4378"; tiga alamat; "© 2026 Solstice Works North. All Rights Reserved." (listing).

## §4 Sub-halaman
- /pricing: H1 "OOPS! THAT PAGE CAN’T BE FOUND." SEEN; salinan atas diringkas (tidak ada yang ditemukan di lokasi ini, saran untuk mencari); kotak "Search" ditampilkan. Dicoba ulang satu kali; 404 identik. Tab title "Page not found | Solstice Works North".
- /about: redirect ke /about-us/ — H1 "ABOUT US" SEEN; salinan atas diringkas (pendekatan inovatif dan unik untuk perawatan estetika, kulit, anti-ageing di Atlanta, Dallas, Miami; perangkat modern; rencana khusus menggabungkan treatment di klinik, skincare di rumah, strategi kulit); fakta kunci (listing, di bawah salinan atas): "MEET OUR TEAM", "MANAGEMENT", "PAUL Solstice Works North", "Owner & Master Aesthetician". Tab title "About Us | Solstice Works North Medical Spa".
- /blog: redirect ke /blog/ — H1 "THE BLOG" SEEN; H3 "BY Solstice Works North" SEEN; filter "ALL", "BODY", "CHEMICAL PEELS", "INJECTABLES", "LASERS", "MEDIA", "SKIN TREATMENTS", "UNCATEGORIZED"; postingan pertama: "BEST LASER HAIR REMOVAL IN MIAMI: WHAT YOU SHOULD KNOW BEFORE YOUR FIRST SESSION", "BEST BOTOX IN ATLANTA: A CELEBRITY-INSPIRED GUIDE TO AGELESS SKIN", "BEHIND THE ESSENCE OF Solstice Works North". Area gambar dua kartu postingan pertama putih/kosong di screenshot. Tab title "Blog | Solstice Works North".
- /contact: redirect ke /contact-us/ — H1 "CONTACT DETAILS" SEEN, dengan teks vertikal "GET IN TOUCH"; fakta kunci: tiga alamat yang sama seperti footer, email "hello@solsticeworksnorth.example", telepon "(404)430-4378", jam "Mon - Fri: 10AM - 6PM", "Sat: 10AM - 4PM", "Hours may vary", sosial "Facebook", "Instagram", "Youtube", "Twitter", "Tiktok". Gambar hero kiri masih dimuat saat penangkapan (1 gambar pending) dan tampak hitam/kosong. Heading formulir "HAVE ANY QUESTIONS?" listing-only di bawah bagian atas. Tab title "Contact Us | Solstice Works North".
- /careers: H1 "OOPS! THAT PAGE CAN’T BE FOUND." SEEN; salinan 404 dan kotak pencarian yang sama seperti /pricing. Dicoba ulang satu kali; 404 identik. Tab title "Page not found | Solstice Works North".
- Di kedua halaman 404, logo header dan navigasi terdaftar di halaman tetapi tidak dirender secara terlihat di screenshot — hanya "(770) 821-6856" dan tombol "SHOP NOW" berbingkai kosong yang terlihat di atas.

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 di HTML mentah. Iframe: 3 di listing (semua embed Google Maps di "OUR LOCATIONS"); 6 di HTML mentah (3 Maps + 1 GTM noscript + 2 gform ajax frame).
- Animasi teramati browser: strip logo pers berubah posisi antar screenshot; penghitung statistik menghitung naik ("464K" → "465K"; "0" untuk keempat statistik segera setelah reload, sebelum menghitung lagi). Tidak ada autoplay video.
- Area kosong: karusel skincare kosong putih tanpa produk; area Instagram "REAL TIME RESULTS" ubin marmer gelap + satu ubin putih kosong, tanpa foto; di "LEARN MORE", area gambar tiga kartu blog pertama putih/kosong. Pemeriksaan gambar browser melaporkan 0 gambar HTML tidak tersedia.
- Varian setelah reload: tidak ada dalam layout, heading, atau konten atas; hanya penghitung statistik yang mulai lagi dari 0.

## §6 Warna dan tipografi (terukur dari terminal)
- Hex tersering di CSS situs: #c02b0a (17×), #607382 (12×), #818a91 (10×), #c6b282 (9×), #f2f3f5 (7×), #e0e0e0 (7×), #ffffff (6×), #f4f4f4 (6×), #fafafa (6×), #efefef (6×).
- Font: "Avenir", "Jost", "Lato", "Open Sans", -apple-system/BlinkMacSystemFont/"Segoe UI"/Roboto/"Helvetica Neue"/Arial.
- Layout: breakpoint min-width 768px (32×) / max-width 767px (23×) / max-width 640px (19×) / max-width 1024px (15×); radius tersering 100%/4px/3px; font-size tersering 14px/16px/15px.

## §7 Animasi — ringkasan
- Keyframes: 33 @solsticeworksnorth di CSS — OpenTop .5s ease-in; fade-in-down/right/up 1.5s ease-out; blink-cursor .7s infinite; fa-spin 1s/2s; gformLoader 1.1s linear infinite; sk-bouncedelay 1.4s ease-in-out both; swiper-preloader-spin 1s linear infinite; uael-drop-in/out .8s; uael-push-in/out .6s; uael-rotate-in/out 1.2s; uael-slide-in/out .6s; cqFadeIn .3s ease-out; cqSlideIn .5s ease-out; cqSpin .8s linear infinite.
- Transisi umum: .12s–.45s (tersering .2s/.3s ease, cubic-bezier(.455,.03,.515,.955) 15×).
- Header: TIDAK ada aturan position untuk header di CSS situs (ucss); sticky Elementor via JS (data-settings sticky:"top", sticky_effects_offset 200; .elementor-sticky--active hanya z-index di CSS). Header hitam tetap menempel teramati di browser.
- prefers-reduced-motion ADA (5 aturan @media).
- Penghitung statistik dan strip logo pers: interval tidak terukur; tidak ada aturan durasi yang cocok di CSS.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Header hitam fixed (teramati browser) | tidak tercatat (tidak ada aturan position untuk header di CSS; sticky Elementor via JS) | tidak tercatat | Belum terverifikasi |
| 2 | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | Terverifikasi |
| 3 | 6 `<iframe>` di HTML mentah (3 Google Maps + 1 GTM noscript + 2 gform ajax) | 6 `<iframe>` di HTML mentah | 6 `<iframe>` di HTML mentah | Terverifikasi |
| 4 | Penghitung statistik menghitung naik (464K → 465K) | tidak tercatat (interval tidak terukur) | tidak tercatat | Belum terverifikasi |
| 5 | Strip logo pers bergerak | tidak tercatat (interval tidak terukur) | tidak tercatat | Belum terverifikasi |
| 6 | prefers-reduced-motion di CSS | ADA (5 aturan) | ADA (5 aturan) | Terverifikasi |
| 7 | Animasi fade-in (fade-in-up/down/right) | 1.5s (terukur di CSS) | ease-out | Terverifikasi |
| 8 | Loader/preloader (gformLoader / swiper-preloader-spin) | 1.1s (gformLoader, terukur di CSS) | linear | Terverifikasi |
| 9 | Jumlah @solsticeworksnorth di CSS | 33 @solsticeworksnorth di CSS | 33 @solsticeworksnorth di CSS | Terverifikasi |
| 10 | Tidak ada gerakan lain teramati | tidak ada gerakan teramati (teramati browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=7, B=3, X=0. Filled: 12/20.

## §9 Media
- Video: 0 di listing; 0 di HTML mentah. Iframe: 3 di listing (Google Maps); 6 di HTML mentah (3 Maps + 1 GTM noscript + 2 gform ajax frame). Gambar: 69 `<img>` di HTML mentah; 0 tidak tersedia di pemeriksaan browser.

## §10 Testimoni
- Tidak ada bagian testimoni di homepage; tidak ada nama testimoni di viewport atau listing halaman.

## §11 Harga
- Tidak ada nama atau harga produk yang teramati di homepage. Karusel skincare kosong; panduan harga hanya tombol kategori, tanpa harga.

## §12 Catatan dan perbedaan
- **Terminal OK:** homepage 1.070.596 byte; CSS 1 file (LiteSpeed ucss), total 862.836 karakter.
- **Raw HTML:** H1 mentah ×1 ("World's highest rated #1 <br> premier celebrity medical spa" — huruf kecil, terbelah `<br>`); video mentah 0; iframe mentah 6; img mentah 69.
- **Raw vs browser — video/iframe:** video 0 = 0; iframe 6 mentah vs 3 listing (tambahan: 1 GTM noscript + 2 gform ajax frame, tidak muncul di listing browser).
- **Raw vs browser — H1:** teks mentah huruf kecil dengan `<br>`; browser menampilkan huruf besar (CSS text-transform: uppercase) — build memakai teks seperti terlihat di browser.
- **Header:** sticky teramati di browser, tetapi CSS (ucss) tidak membawa aturan position untuk header — baris §8A R1 mengikuti preseden 8peach b229 (state fixed/sticky teramati browser tanpa aturan position di CSS = 0). Sticky Elementor tercatat di data-settings header (sticky:"top", offset 200).
- **Footer "Sitemap" dan baris copyright:** ada di listing halaman tetapi tidak dikonfirmasi di screenshot viewport akhir — "Sitemap" TIDAK dibangun sebagai H2 (hanya dicatat di sini); copyright dibangun di footer.
- **Tab title:** homepage "Top-Rated Med Spa | Solstice Works North | ATL, Dallas, Miami"; /pricing dan /careers "Page not found | Solstice Works North"; /about "About Us | Solstice Works North Medical Spa"; /blog "Blog | Solstice Works North"; /contact "Contact Us | Solstice Works North".
- **Redirect:** /about → /about-us/; /blog → /blog/; /contact → /contact-us/; /pricing dan /careers tanpa redirect.
- **§8A counts:** V=7, B=3, X=0. Filled: 12/20.
