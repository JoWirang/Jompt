# Spesifikasi — Northbound Prime (batch 240, #1196)

Situs: https://northboundprime.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## §1 Ringkasan
- Homepage: https://northboundprime.example — tanpa redirect — judul "Northbound Prime: top-rated web development company".
- Banner cookie — SEEN di setiap halaman, di kiri bawah, tidak pernah ditutup. Teks: judul "We value your privacy"; isi "We use cookies to enhance your browsing experience, serve personalised ads or content, and analyse our traffic. By clicking "Accept All", you consent to our use of cookies."; tombol "Customise", "Reject All", "Accept All"; baris footer "Powered by CookieYes". Banner tetap menempel saat scrolling dan berulang kali menutupi konten halaman.
- Preloader — SEEN sebagai overlay hitam layar penuh yang memblokir pada pemuatan pertama, pada reload, dan pada setiap navigasi sub-halaman: "Northbound Prime®" di kiri, "SINCE 2006" di kanan, tanda putih seperti X di tengah, garis tipis di bawah, dan persentase yang menghitung naik (0%, 13%, 36%, 43%, 59%, 100% di tampilan berurutan; tidak ada durasi yang diklaim).
- Header — SEEN tetap di atas: logo Northbound Prime, "SERVICES", "INDUSTRIES", "TECHNOLOGIES", "PROJECTS", "CONTACT US", "Menu". Header tetap menempel saat scrolling.
- H1: "Home" — listing-only, tidak pernah SEEN; judul atas yang dominan secara visual adalah H2 "We Care to Deliver Useful Software" (SEEN).
- TIDAK ADA harga di mana pun di homepage.
- Footer: "Northbound Prime Sp. z o.o.", "Al. Jerozolimskie 94", "00-807 Warszawa", "Poland", "VAT-ID: PL7010440690".
- Jumlah video dan iframe dari listing halaman: tidak ada elemen video dan tidak ada elemen iframe yang terhitung di listing halaman yang diamati; 1 video, 0 iframe di HTML mentah.
- /pricing, /contact, /careers: halaman 404. /about: redirect ke /about-us. /blog: redirect ke /resources.

## §2 Struktur halaman
- `index.html` — homepage (header fixed + preloader + wordmark "Northbound Prime" + band ungu + H1 "Home" listing-only + "What We Do" + proyek + "Our Tech Stack" + "Core Industries" + "In Numbers" + "Our Achievements" + testimoni + footer ungu + banner cookie).
- `pricing.html` — halaman 404 (H1 "Page not Found" listing-only; tombol "BACK TO HOME PAGE").
- `about.html` — /about-us (H1 "About Us" SEEN; foto empat orang di meja di kantor; "The DNA" / values).
- `blog.html` — /resources (H1 "Resources" SEEN; filter "SECTIONS: ALL ARTICLES", "AUDIENCE", "TAG"; artikel pertama tentang headless Magento).
- `contact.html` — halaman 404 (H1 "Page not Found" SEEN; "Error 404"; tombol "BACK TO HOME PAGE").
- `careers.html` — halaman 404 (H1 "Page not Found" listing-only; tautan "Back to Home page").
- `style.css` — gaya (ungu merek #641aee, kuning merek #d5cc86; Helvetica Now Pro Display + Suisse Intl Mono; token terukur dari terminal).
- `script.js` — catatan + banner cookie sengaja tidak ditutup.

## §3 Homepage
- Atas (setelah Home, dan lagi setelah reload): header putih; wordmark "Northbound Prime" hitam besar; band ungu dengan H2 putih "We Care to Deliver Useful Software" dan tautan "GET IN TOUCH →"; foto kecil di kiri berupa tangan memegang tablet yang menampilkan X; "ABOUT Northbound Prime" dan pengantar "We're Northbound Prime. We build useful software, modernize systems, and apply AI responsibly for businesses worldwide."; "SCROLL DOWN" di kanan bawah.
- H1 "Home" — listing-only (di HTML mentah: `<h1 class="sr-only">Home</h1>`).
- Ringkasan: situs menyajikan Northbound Prime sebagai perusahaan software yang membangun software berguna, memodernisasi sistem lama, dan menerapkan AI secara bertanggung jawab untuk bisnis di seluruh dunia; bagian "What We Do" merangkum layanan dari konsep pertama hingga pengembangan produk jangka panjang; bagian Tech Stack, Core Industries, In Numbers, Achievements, dan testimoni merangkum teknologi, sektor, rekam jejak, dan umpan balik klien; dua bagian "What's Your Next Move?" mengundang pengunjung membicarakan proyek.
- Layanan: "Custom Software Development", "Legacy Modernization", "E-commerce Development", "AI Development & Consulting", "Product Design", "Quality Assurance", "Team as a Service".
- Studi kasus (listing): "A Digital Revamp for the Beauty and Wellness Brand", "A Cloud Platform…", "The New Global Sales and Support Platform", "The New Magento Store…"; klien: VMR Wheels, benx, AppyBee, THE OCCASIONIST STUDIO, Match Link, hotLead, muse, GIPSYY, EASTON, impak Analytics.
- Heading: H2 "We Care to Deliver Useful Software" SEEN; H2 "We're Northbound Prime…" SEEN; H2 "What We Do" listing-only; H2 "What's Your Next Move?" SEEN (dua kali); H2 "Our Tech Stack" (09) SEEN; H2 "Core Industries" (06) SEEN; H2 "In Numbers" SEEN; H2 "Our Achievements" (08) SEEN; H2 "Our Clients Say It Best" SEEN. Label: "WHAT WE DO", "OUR PROJECTS", "OUR TECH STACK", "CORE INDUSTRIES", "IN NUMBERS", "OUR ACHIEVEMENTS", "TESTIMONIALS"; nomor bagian (01)–(09).
- Footer: string persis seperti §1; "©2026 Northbound Prime SP. Z O.O. ALL RIGHTS RESERVED.", "PRIVACY POLICY", "AI USAGE & SAFETY POLICY", "WE ARE PARTNERS OF:" (Twilio, Adobe Solution Partner, Polish Chamber of Healthcare IT), "DESIGNED BY" Obys, sosial "LinkedIn", "Facebook", "Dribbble", "Instagram" (listing-only). Kolom footer "CONTACT", "INDUSTRIES", "SERVICES", "NAVIGATION" SEEN.

## §4 Sub-halaman
- /pricing: H1 "Page not Found" — listing-only. Salinan atas, diringkas: halaman tidak ada, dengan tautan "Back to Home page". Template 404 situs, bukan halaman pricing; tidak ada pricing, paket, atau harga. Judul "Northbound Prime".
- /about (URL akhir /about-us): H1 "About Us" — SEEN, teks putih besar di atas foto empat orang di meja di kantor. Pengantar Northbound Prime yang sama seperti di homepage. Bagian berikutnya di listing adalah "The DNA" / values. Judul "About Northbound Prime - Software Development Partner".
- /blog (URL akhir /resources): H1 "Resources" — SEEN, teks hitam besar. Filter "SECTIONS: ALL ARTICLES", "AUDIENCE", "TAG", "SCROLL DOWN"; artikel pertama di listing tentang headless Magento (judul sebagian tertutup banner cookie). Judul "Resources — Articles, Podcasts & eBooks | Northbound Prime".
- /contact: H1 "Page not Found" — SEEN, teks putih di band hitam, dengan "Error 404" hitam besar di atasnya di atas putih. Tombol "BACK TO HOME PAGE" (SEEN). Template 404 yang sama seperti /pricing; navigasi situs memakai "Contact Us". Judul "Northbound Prime".
- /careers: H1 "Page not Found" — listing-only. Template 404 yang sama; navigasi footer memakai bentuk tunggal "Career". Judul "Northbound Prime".

## §5 Media dan animasi — ringkasan
- Video: tidak terhitung di listing; 1 di HTML mentah (polcode_main_formatted_71dbd6159b.mp4, playsInline, preload metadata, transition-opacity duration-300, opacity-0). Iframe: tidak terhitung di listing; 0 di HTML mentah. Gambar: 265 `<img>` di HTML mentah; browser: 0 terdekod di tahap hitam, 36 terdekod di tahap logo klien, 1 terdekod di footer.
- Animasi teramati browser: persentase preloader naik dan tanda X terisi/memudar; header dan konten utama memudar masuk begitu preloader mencapai 100% di halaman 404; salinan atas halaman About tampak terdistorsi/terpotong di tengah animasi; bentuk X 3D kaca di In Numbers berubah posisi antar scroll berurutan; kartu Achievements (01–03/07, lalu 01–07) serta kartu testimoni berubah antar scroll berurutan, konsisten dengan karusel drag horizontal. Tidak ada durasi yang diukur dari browser.
- Kegagalan: sembilan posisi scroll homepage pertama seluruhnya hitam kecuali banner cookie; beberapa tampilan melaporkan gambar pending (gambar 287×287 dan 1904×998); di /pricing dan /careers area utama masih putih kosong di screenshot akhir bahkan setelah listing preloader menunjukkan 100%.
- Varian setelah reload: atas yang identik dengan tampilan setelah Home, setelah preloader hitam yang sama; URL sama, judul sama, banner cookie ada lagi.

## §6 Warna dan tipografi (terukur dari terminal)
- Warna token: ungu merek #641aee; kuning merek #d5cc86; ungu-400 #7a669e; hitam merek #100f10; putih #fff.
- Font: Helvetica Now Pro Display (fontPrimary, woff2: HelveticaNowProDisplayMedium/Regular) + Suisse Intl Mono (fontMono, woff2: SuisseIntlMono_Regular).

## §7 Animasi — ringkasan
- Keyframes di CSS (41): arrow-advance-clone, arrow-advance-main, badge-collapse-closed, badge-collapse-open, badge-stagger-in, badge-stagger-out, card-reveal-in, clientMarquee, collapsible-closed, collapsible-open, crawling-line-k, crawling-line-reverse-k, fade-in, fade-in-scale, menu-bar-burger, menu-bar-cross, mulShdSpin, pin-bounce, pin-jump, rotation, row-collapse-closed, row-collapse-open, row-stagger-in, row-stagger-out, scale-in, scale-in-soft, scroll-arrow-clone, scroll-arrow-main, shake, slide-down, slide-in-diagonal, slide-in-left, slide-in-up, slideDown, slideUp, slot-swap-in, slot-swap-out, slot-swap-out-fade, slot-swap-out-overlay, slot-swap-out-parallax.
- Durasi terukur: marquee clientMarquee 30s linear infinite; rotation 1s linear infinite; mulShdSpin 1.3s linear infinite; pin-bounce .7s ease-out both; pin-jump 2s ease-in-out infinite; scroll-arrow 2.4s cubic-bezier(.4,0,.2,1) infinite; scale-in 1.5s var(--ease-out); scale-in-soft 1.7s var(--ease-out); card-reveal-in .6s var(--ease-out); slide-in-up .5s var(--ease-out); fade-in-scale .5s var(--ease-out); slideDown/slideUp .45s var(--ease-in-out); shake .5s ease-in; arrow-advance .3s ease-in-out; menu-bar .45s/.55s linear; slot-swap .5s/.85s var(--ease-out); badge .35s/.3s var(--ease-out); collapsible .3s/.4s var(--ease-out); row .45s/.5s var(--ease-out).
- Transisi terukur: background-color .3s ease-in-out (tersering); opacity .5s ease-out; transform 1.4s cubic-bezier(.22,1,.36,1); clip-path .5s cubic-bezier(.7,.12,.2,.86); stroke-dashoffset .5s cubic-bezier(.77,0,.18,1); header transition transform/opacity/color 900ms cubic-bezier(0.16,1,0.3,1) (HTML mentah).
- Easing: --ease-out: cubic-bezier(.22,.61,.36,1); --ease-in-out: cubic-bezier(.65,.05,.36,1); ease tersering di CSS (68×), ease-in-out 56×, ease-out 31×.
- prefers-reduced-motion: ADA (24 penyebutan di CSS, 18 aturan reduce).
- Header: `<header class="fixed inset-x-0 top-0 …">` di HTML mentah + `.fixed{position:fixed}` di CSS.
- Banner cookie: TIDAK ADA di HTML mentah (widget CookieYes, di-inject via JS); tidak ada aturan position untuk panel di CSS situs.
- Preloader: teks "Northbound Prime®" / "SINCE 2006" TIDAK ADA di HTML mentah (di-render JS).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Preloader hitam + counter % (0→100) | tidak tercatat (preloader tidak ada di HTML mentah; durasi penghitungan tidak terukur di browser) | tidak tercatat | Belum terverifikasi |
| 2 | Header tetap di atas (position:fixed) | 0,9 detik (header transition duration 900ms, terverifikasi di HTML mentah) | cubic-bezier(0.16,1,0.3,1) (terverifikasi di HTML mentah) | Terverifikasi |
| 3 | Banner cookie tetap kiri bawah | tidak tercatat (widget CookieYes, tidak ada di HTML mentah; tidak ada aturan position untuk panel di CSS situs) | tidak tercatat | Belum terverifikasi |
| 4 | 1 `<video>` di HTML mentah (polcode_main_formatted_71dbd6159b.mp4) | 0,3 detik (transition-opacity duration-300 pada elemen video, terverifikasi di HTML mentah) | tidak tercatat | Terverifikasi |
| 5 | Marquee logo klien (clientMarquee) | 30 detik (var(--animate-marquee): clientMarquee 30s linear infinite, terverifikasi di CSS) | linear | Terverifikasi |
| 6 | Bentuk X 3D kaca di In Numbers berubah posisi antar scroll | tidak tercatat (gerakan teramati tanpa durasi; tidak ada aturan terukur yang terikat pada elemen ini di CSS) | tidak tercatat | Belum terverifikasi |
| 7 | Karusel Achievements + testimoni (drag horizontal) | tidak tercatat (perubahan antar scroll tanpa interval terukur) | tidak tercatat | Belum terverifikasi |
| 8 | Konten memudar/masuk (scale-in, card-reveal-in, slide-in-up, fade-in-scale) | 1,5 detik / 1,7 detik / 0,6 detik / 0,5 detik (terverifikasi di CSS) | cubic-bezier(.22,.61,.36,1) (var(--ease-out), terverifikasi di CSS) | Terverifikasi |
| 9 | Transisi umum (tersering di CSS) | 0,3 detik (background-color .3s ease-in-out, terverifikasi di CSS) | ease-in-out | Terverifikasi |
| 10 | prefers-reduced-motion di CSS | ADA (24 penyebutan di CSS, 18 aturan reduce) | tidak berlaku (animasi hanya saat motion diizinkan) | Terverifikasi |

§8A counts: V=6, B=4, X=0. Filled: 11/20.

## §9 Media
- Video: tidak terhitung di listing; 1 di HTML mentah (polcode_main_formatted_71dbd6159b.mp4, playsInline, preload metadata). Iframe: tidak terhitung di listing; 0 di HTML mentah. Gambar: 265 `<img>` di HTML mentah.
- Sembilan posisi scroll homepage pertama seluruhnya hitam kecuali banner cookie; gambar pending di beberapa tampilan; /pricing dan /careers area utama putih kosong di screenshot akhir.

## §10 Testimoni
- Nama testimoni saja (teks kutipan tidak dikutip): Piotr Jankiewicz — SEEN ("Co-Owner, MAXIMIZING POLSKA"); Łukasz Ciesielski, David Fenton, Mike Jones, Michael Stahler — listing-only. Kartu testimoni menampilkan lencana "DRAG" yang menutupi kutipan di screenshot.

## §11 Harga
- TIDAK ADA harga di mana pun di homepage; tidak ada harga yang terlihat di screenshot mana pun dan tidak ada harga yang muncul di listing halaman untuk layanan, produk, atau studi kasus apa pun.

## §12 Perbedaan dan catatan
- H1 mentah ×1: `<h1 class="sr-only">Home</h1>` — sama dengan listing browser (H1 "Home" listing-only).
- Raw vs browser — video: 1 `<video>` di HTML mentah vs tidak terhitung di listing browser — dibangun sebagai panel video berlabel, bukan elemen `<video>`.
- Raw vs browser — banner cookie: widget CookieYes, tidak ada di HTML mentah dan tidak ada aturan position-nya di CSS situs; build menempelkannya fixed di kiri bawah mengikuti observasi browser.
- Raw vs browser — preloader: teks "Northbound Prime®" / "SINCE 2006" tidak ada di HTML mentah (di-render JS); build menampilkan preloader sebagai panel berlabel, bukan overlay pemblokir, karena durasinya tidak terukur.
- Raw vs browser — header: class "fixed" di HTML mentah + aturan `.fixed{position:fixed}` di CSS; build memakai position:fixed mengikuti observasi browser dan HTML mentah.
- Sembilan langkah scroll pertama homepage ter-render hitam di observasi — build menampilkan bagian-bagian itu normal dari listing, dengan panel catatan.
- Tidak ada literal "USD" di situs ini; tidak ada harga dengan simbol "$" di situs ini.
