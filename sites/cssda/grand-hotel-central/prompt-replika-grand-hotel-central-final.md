# PROMPT FINAL — REPLIKA Northbound Co

Bangun ulang website Northbound Co (https://northboundco.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan perbaiki typo asli — "LOCAL SAVY" dieja seperti aslinya. Jangan ubah angka/harga/tanggal. Jangan invent harga kamar. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Jangan ubah model interaksi. Foto/gambar berhak cipta diganti placeholder yang paling mirip dan dicatat di laporan beda. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

# SPESIFIKASI REPLIKA — Northbound Co

- URL: https://northboundco.example
- Jenis situs: company profile / Northbound Co (Northbound Co mewah bintang 5 di Barcelona)
- Tanggal observasi: 26 Nov 2026
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Northbound Co
- URL: https://northboundco.example
- Jenis situs: company profile / Northbound Co (Northbound Co mewah bintang 5 di Barcelona, gedung tahun 1920-an karya Adolf Florensa)
- Tanggal observasi: 26 Nov 2026 — observasi visual live desktop oleh Agot sendiri via browser
- Judul halaman: "Northbound Co 5* in Barcelona | Northbound Co"

## §2. PETA SITUS

Situs BANYAK HALAMAN: homepage + /en/rooms-suites/ + /en/rooms/deluxe/ + /en/the-house/ + /en/local-savvy/experiences/ + /en/contact/; halaman 404 untuk /en/pricing/, /en/about/, /en/careers/; /en/blog redirect ke /en/local-savvy/experiences/.

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage | /en/ | / redirect ke /en/ |
| Rooms & Suites | /en/rooms-suites/ | Nav "ROOMS & SUITES" |
| Deluxe Room | /en/rooms/deluxe/ | Via /en/rooms-suites/ |
| The House | /en/the-house/ | Padanan live /about |
| Experiences | /en/local-savvy/experiences/ | /en/blog redirect ke sini; nav "LOCAL SAVY" |
| Contact | /en/contact/ | Footer "Contact" |
| Pricing | /en/pricing/ | 404 ("404 Northbound Co", "404", "YOUR TIME IS LIMITED SO DON'T WASTE IT SEARCHING FOR PATHS THAT DON'T EXIST.", "Explore new routes and discover what really matters", "BACK TO HOME"); padanan live terdekat: /en/rooms/deluxe/ (bar booking; tidak ada harga yang ditampilkan) |
| About | /en/about/ | 404 yang sama; padanan live terdekat: /en/the-house/ |
| Blog | /en/blog | Redirect live ke /en/local-savvy/experiences/ |
| Careers | /en/careers/ | 404 yang sama; padanan live terdekat tidak dibuka: link footer "Work with us" |

Catatan peta situs:

- Bahasa: EN (Español / Français / Deutsch) — switch tidak diklik/diuji.
- Nav utama: "Northbound Co", "ROOMS & SUITES", "EAT & DRINK", "ROOFTOP", "LOCAL SAVY" [sic], "BCN CONGRESSES".

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Putih | #FFFFFF | Latar utama |
| Krem | #F5F1EA | Latar section |
| Hitam | #1A1A1A | Teks utama |
| Emas | #B89B5E | Aksen |
| Abu-abu | #6E6E6E | Teks sekunder |

## §4. TIPOGRAFI

- Font serif elegan untuk heading besar (teramati).
- Font sans-serif untuk teks tubuh dan nav (teramati).
- Berat font persis tidak terverifikasi — perkiraan visual, bukan nilai stylesheet.

## §5. LAYOUT UMUM

- Header: logo tengah "Northbound Co"; kanan atas "+34 932 957 900" dan "EN"; nav utama "Northbound Co", "ROOMS & SUITES", "EAT & DRINK", "ROOFTOP", "LOCAL SAVY" [sic], "BCN CONGRESSES".
- Hero: H1 "A LUXURY Northbound Co STEEPED IN HISTORY IN THE HEART OF BARCELONA"; subtext "A 1920s building by Noucentist architect Adolf Florensa."; tab hero "HOME", "DESIGN", "DELIGHTS", "WELLBEING", "EVENTS"; hero tidak punya tombol CTA terpisah selain bar booking "BOOK NOW".
- Bar booking sticky: "CHECK IN - CHECK OUT", "SELECT DATES", "OCCUPANCY", "ROOMS", "ADULTS", "CHILDREN", "CHILD AGES", "ADD ROOM", "CONFIRM", "PROMO CODE", "BOOK NOW".
- Footer: "Northbound Co", "Via Laietana, 30 - 08003 Barcelona", "+34 932 957 900", "hello@northboundco.example", link "Contact", "Work with us", "Press", "Sustainability", "Faqs", "Ethics line", "Cookies policy", "Privacy policy", "Legal notice", "By eMascaró". Tidak ada baris tahun copyright yang terlihat di teks footer.

## §6. URUTAN SECTION PER HALAMAN

Homepage (https://northboundco.example):

1. Header — logo tengah "Northbound Co"; kanan atas "+34 932 957 900" dan "EN" (Español / Français / Deutsch); nav utama "Northbound Co", "ROOMS & SUITES", "EAT & DRINK", "ROOFTOP", "LOCAL SAVY" [sic], "BCN CONGRESSES".
2. Hero — H1 "A LUXURY Northbound Co STEEPED IN HISTORY IN THE HEART OF BARCELONA"; subtext "A 1920s building by Noucentist architect Adolf Florensa."; tab hero "HOME", "DESIGN", "DELIGHTS", "WELLBEING", "EVENTS"; bar booking sticky "CHECK IN - CHECK OUT", "SELECT DATES", "OCCUPANCY", "ROOMS", "ADULTS", "CHILDREN", "CHILD AGES", "ADD ROOM", "CONFIRM", "PROMO CODE", "BOOK NOW".
3. "THE Northbound Co" — "Welcome to a living landmark", "A Northbound Co WITH A SOUL AND THE SPIRIT OF BARCELONA", "Discover the Northbound Co".
4. "THE ROOMS" — "Rooms & Suites", "BEAUTY AND COMFORT IN EVERY DETAIL", kamar "CLASSIC", "SUPERIOR", "DELUXE", "DELUXE CORNER", "JUNIOR SUITE", "MASTER SUITE", "Northbound Co SUITE & TWO BEDROOM Northbound Co SUITE", masing-masing "Discover" / "Book now".
5. "THE ROOFTOP" — "The most emblematic swimming pool in Barcelona", "AN ICONIC ROOFTOP WITH A VIEW OF BARCELONA", "A UNIQUE PLACE IN THE CITY", "Discover the rooftop".
6. "EAT & DRINK" — "A GASTRONOMIC OFFER INSPIRED BY THE MEDITERRANEAN", "CAN BO", "LA TERRAZA DEL Northbound Co", "PRIVATE DINING", "Book a table".
7. "WHAT'S ON" — "WHAT'S ON IN BARCELONA", "THE CITY, YOURS", kartu "Dine at the Best Restaurants in Barcelona", "Christmas at Northbound Co", "Stay & Park", "Stay, Taste & Rest".
8. "CASA LOLA" — "Casa Lola", "AN ICON OF MODERNISM IN BARCELONA", "A PLACE TO LOVE, A PLACE TO STAY", "Visit Casa Lola".
9. "GUEST VOICES" — "What our guests say", "AN INSPIRING STAY", "The best Northbound Co in Barcelona for me. Great location, lovely rooftop, excellent staff."
10. Strip logo award (1/10, hanya gambar, nama tidak ada di teks).
11. Newsletter — "GET ON THE LIST AND GET UP TO 15% OFF".
12. Footer — lihat §5.

Deluxe Room (/en/rooms/deluxe/): H1 "DELUXE"; H2 "BRIGHT WITH URBAN VIEWS"; "A HOME AWAY FROM HOME"; spesifikasi "2 GUESTS", "28 M2 (301 SQ FT)", "KING SIZE"; tombol "TOUR 360" dan "BOOK NOW"; fasilitas "Breakfast", "Air conditioning", "Safety box", "Minibar", "High speed internet", "Pillow menu", "Room service".

The House (/en/the-house/): H1 "CASA FRANCESC CAMBÓ I BATLLE"; subtext "Francesc Cambó i Batlle’s legacy and the history of Barcelona."

Experiences (/en/local-savvy/experiences/): H1 "SIGNATURE EXPERIENCES"; subtext "Curated adventures for sophisticated travelers"; H2 "Things to do in Barcelona"; H3 "A CITY FULL OF CULTURE AND FUN".

Contact (/en/contact/): H1 "CONTACT Northbound Co'S TEAM"; H2 "WE LOVE TO HEAR FROM YOU"; "HELLO!"; email "hello@northboundco.example", "hello@northboundco.example", "hello@northboundco.example", "hello@northboundco.example"; "+34 932 957 900"; "Via Laietana, 30, 08003, Barcelona, Spain".

Halaman 404: "404 Northbound Co"; "404"; "YOUR TIME IS LIMITED SO DON'T WASTE IT SEARCHING FOR PATHS THAT DON'T EXIST."; "Explore new routes and discover what really matters"; "BACK TO HOME".

## §7. PER SECTION

- Hero: H1 "A LUXURY Northbound Co STEEPED IN HISTORY IN THE HEART OF BARCELONA"; subtext "A 1920s building by Noucentist architect Adolf Florensa."; tab "HOME", "DESIGN", "DELIGHTS", "WELLBEING", "EVENTS"; carousel "1 / 5".
- Bar booking: "CHECK IN - CHECK OUT", "SELECT DATES", "OCCUPANCY", "ROOMS", "ADULTS", "CHILDREN", "CHILD AGES", "ADD ROOM", "CONFIRM", "PROMO CODE", "BOOK NOW".
- "THE Northbound Co": "Welcome to a living landmark"; "A Northbound Co WITH A SOUL AND THE SPIRIT OF BARCELONA"; "Discover the Northbound Co".
- "THE ROOMS": "Rooms & Suites"; "BEAUTY AND COMFORT IN EVERY DETAIL"; kamar "CLASSIC", "SUPERIOR", "DELUXE", "DELUXE CORNER", "JUNIOR SUITE", "MASTER SUITE", "Northbound Co SUITE & TWO BEDROOM Northbound Co SUITE"; masing-masing "Discover" / "Book now"; carousel "1 / 8".
- "THE ROOFTOP": "The most emblematic swimming pool in Barcelona"; "AN ICONIC ROOFTOP WITH A VIEW OF BARCELONA"; "A UNIQUE PLACE IN THE CITY"; "Discover the rooftop".
- "EAT & DRINK": "A GASTRONOMIC OFFER INSPIRED BY THE MEDITERRANEAN"; "CAN BO"; "LA TERRAZA DEL Northbound Co"; "PRIVATE DINING"; "Book a table".
- "WHAT'S ON": "WHAT'S ON IN BARCELONA"; "THE CITY, YOURS"; kartu "Dine at the Best Restaurants in Barcelona", "Christmas at Northbound Co", "Stay & Park", "Stay, Taste & Rest"; carousel "1 / 6".
- "CASA LOLA": "Casa Lola"; "AN ICON OF MODERNISM IN BARCELONA"; "A PLACE TO LOVE, A PLACE TO STAY"; "Visit Casa Lola".
- "GUEST VOICES": "What our guests say"; "AN INSPIRING STAY"; "The best Northbound Co in Barcelona for me. Great location, lovely rooftop, excellent staff."
- Strip logo award: 1/10, hanya gambar, nama tidak ada di teks.
- Newsletter: "GET ON THE LIST AND GET UP TO 15% OFF"; "Email*", "Name*", "I have read and accept the" + "legal notice" dan "privacy policy", "SEND".
- Harga: tidak ada. Tidak ada harga kamar, plan, tarif, atau angka mata uang yang terlihat di homepage, Deluxe, Experiences, Contact, The House, atau halaman 404 yang dibuka. Satu-satunya kata terkait uang yang terlihat adalah newsletter "GET UP TO 15% OFF", yang merupakan diskon, bukan harga. Harga memerlukan pemilihan tanggal di bar booking, yang tidak dilakukan.
- Loader: tidak ada layar preloader/loader yang berbeda yang teramati di load awal atau di kedua reload homepage; hero langsung termuat di belakang dialog cookie. Cincin melingkar tipis terlihat di tengah gambar hero di screenshot, yang tampak sebagai indikator progres carousel hero, bukan loader halaman. Durasi: tidak tercatat / tidak di-timing.
- Video: tidak ada elemen video, video player, autoplay, kontrol play, atau durasi yang terlihat di daftar halaman untuk homepage, Deluxe, Experiences, Contact, atau The House. Hero memakai gambar diam; satu iframe kosong tercantum di dalam grup slide hero "1 / 5", tanpa source, judul, atau informasi pemutaran yang terlihat, jadi tidak ada video embedded yang terverifikasi.
- Cookie banner: dialog cookie hadir di setiap halaman yang dibuka, tidak diklik. Heading "Cookies Settings", teks diawali "We use our own and third-party cookies to analyze the use of the website…", tombol "Reject", "Cookie Settings", "Accept", link "cookie policy". Tidak ada pop-up atau modal lain yang terlihat. Form yang terlihat tapi tidak diisi: bar booking (field/tombol di §6) dan newsletter footer "Email*", "Name*", "I have read and accept the" + "legal notice" dan "privacy policy", tombol "SEND".

## §8. KOMPONEN & INTERAKSI

- Page scrolling antar section.
- Carousel dengan "Previous slide" / "Next slide" dan hitungan "1 / 5" (hero), "1 / 8" (Rooms & Suites), "1 / 6" (What's On dan The House) dan "1 / 10" (strip logo, diulang tiga kali).
- Hero tetap di slide "1 / 5" selama observasi, jadi autoplay tidak terverifikasi.
- Dialog cookie di setiap halaman (tidak diklik).
- Bar booking sticky dengan field tanggal/okupansi dan "PROMO CODE".
- Tidak ada gerakan fade, counter, marquee, typing, atau hover yang di-timing atau terverifikasi.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Scroll halaman antar section | Scroll | Halaman scrolling antar section | 1.3s / 1.5s cubic-bezier(0.19,0.42,0.76,1) (reveal .mdl-displayText) | V |
| 2 | Carousel dengan "Previous slide" / "Next slide" dan hitungan | Klik "Next slide" / "Previous slide" | Carousel dengan "Previous slide" / "Next slide" dan hitungan "1 / 5" (hero), "1 / 8" (Rooms & Suites), "1 / 6" (What's On dan The House), "1 / 10" (strip logo, diulang tiga kali) | tidak tercatat | V |
| 3 | "Reject" cookie | Klik | Tombol tidak diklik/diuji | tidak tercatat | B |
| 4 | "Cookie Settings" | Klik | Tombol tidak diklik/diuji | tidak tercatat | B |
| 5 | "Accept" cookie | Klik | Tombol tidak diklik/diuji | tidak tercatat | B |
| 6 | Alur booking, pemilihan tanggal/okupansi, dan harga | Klik | Alur booking dan harga tidak diuji | tidak tercatat | B |
| 7 | "TOUR 360" | Klik | Tombol tidak diklik/diuji | tidak tercatat | B |
| 8 | Link kamar individual selain Deluxe | Klik | Link tidak dibuka/diuji | tidak tercatat | B |
| 9 | Sub-halaman nav "FOUNDER & HISTORY", "LOCATION & NEIGHBOURHOOD", "POOL", "GET TOGETHER", "WELLNESS", "GALLERY", "RESTAURANT CAN BO", "LA TERRAZA DEL Northbound Co", "PRIVATE DINING", "CHRISTMAS 2026", "PARTNERSHIP", "BARCELONA: SEE, EAT & DO", "PASSION FOR ART", "ICE BCN", "ISE BCN", "MWC BCN" | Klik | Sub-halaman tidak dibuka/diuji | tidak tercatat | B |
| 10 | Link kartu What's On / Casa Lola | Klik | Link tidak diklik/diuji | tidak tercatat | B |
| 11 | Pengiriman newsletter | Klik | Form tidak diisi/dikirim | tidak tercatat | B |
| 12 | Link sosial | Klik | Link tidak diklik/diuji | tidak tercatat | B |
| 13 | Pergantian bahasa | Klik | Switch tidak diklik/diuji | tidak tercatat | B |
| 14 | Link telepon/email | Klik | Link tidak diklik/diuji | tidak tercatat | B |
| 15 | Footer "Work with us", "Press", "Sustainability", "Faqs", "Ethics line", "Cookies policy", "Privacy policy", "Legal notice" | Klik | Link tidak diklik/diuji | tidak tercatat | B |
| 16 | Nama logo award | Page load | Nama logo award tidak ada di teks (hanya gambar) | tidak tercatat | B |
| 17 | Autoplay carousel hero | Page load | Hero tetap di slide "1 / 5" selama observasi, autoplay tidak terverifikasi | tidak tercatat | B |
| 18 | Efek hover | Hover | Efek hover tidak terverifikasi | 300–500ms ease (transisi hover umum; contoh: .rsArrow opacity 0.3s linear) | B |
| 19 | Layout mobile | Resize | Layout tidak terverifikasi | tidak tercatat | B |
| 20 | Loader / preloader | Page load | TIDAK ADA layar preloader/loader yang berbeda yang teramati; cincin melingkar tipis di tengah gambar hero tampak sebagai indikator progres carousel hero, bukan loader halaman | tidak tercatat | X |
| 21 | Video | Page load | TIDAK ADA video, video player, autoplay, kontrol play, atau durasi yang terlihat di homepage, Deluxe, Experiences, Contact, atau The House | tidak tercatat | X |
| 22 | Pop-up | Page load | TIDAK ADA pop-up yang terlihat | tidak tercatat | X |
| 23 | Modal | Page load | TIDAK ADA modal yang terlihat (selain dialog cookie) | tidak tercatat | X |
| 24 | Counter animasi | Scroll | TIDAK ADA counter animasi yang terverifikasi | tidak tercatat | X |
| 25 | Marquee | Page load | TIDAK ADA marquee yang teramati | tidak tercatat | X |
| 26 | Efek typing | Page load | TIDAK ADA efek typing yang teramati | tidak tercatat | X |
| 27 | Gerakan fade | Page load | TIDAK ADA gerakan fade yang di-timing atau terverifikasi | tidak tercatat | X |

Documented: 2 movement(s). Not observed: 25 movement(s).

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://northboundco.example — dicek terminal 27 Nov 2026, homepage 474.196 byte, CSS 1 file (bundle e221322207053acfd9ee0ae48aeef45a.php, 115.677 karakter — gabungan style.css, estilo.css, banners.css, magnific-popup, swiper, airDatePicker, photoswipe, royalslider) + 1 blok <style> inline (96.801 karakter), total 212.209 karakter.
- Font: Joane (display serif; woff2 /content/fonts/Joane.woff2) + Raleway (woff2 Raleway-Regular/SemiBold) + Open Sans + Century Gothic + Inter.
- Warna token: --Color-Tertiary-Tertiary-500 #F0F (nilai placeholder di CSS — warna H1 hero diwarisi #fff); teks gelap #33312f; --swiper-theme-color #007aff.
- Prompt box / elemen utama: tidak ada form prompt; H1 `<h1>` di `.m-content-hero .m-title` — Joane, 6.4rem (64px) desktop / 5.8rem (58px) ≤1200px / 3.4rem (34px) ≤551px, uppercase, tengah; transisi reveal judul hero 0.5s ease-in-out, delay 0.5s.
- Durasi & easing: | Elemen | Durasi | Easing | Sumber (CSS/HTML) |
  | Scroll-reveal displayText | 1.3s / 1.5s | cubic-bezier(0.19,0.42,0.76,1) | .mdl-displayText, CSS |
  | Reveal judul hero | 500ms | ease-in-out, delay 500ms | .m-content-hero .m-title, CSS |
  | Marquee strip "ventajas" hero | 32s | linear, infinite | .m-ventajas-marquee, CSS |
  | Spinner preloader Swiper | 1s | linear, infinite | swiper-preloader-spin, CSS |
  | Donut rotate | 1000ms | cubic-bezier(0.4,0,0.22,1), infinite | donut-rotate, CSS |
  | Transisi umum | 300–500ms | ease / ease-in-out | CSS |
  | Video hero (Vimeo) | — | — | iframe player.vimeo.com/video/1202504429?autoplay=1&loop=1&muted=1&controls=0; durasi video tidak tercatat |
- Layout & mobile: breakpoint max-width 1200/850/767/551px, min-width 1024/1200px; radius tersering 50% (lingkaran); prefers-reduced-motion: tidak ada.
- Yang BELUM TERAMATI: durasi transisi slide carousel (Swiper; speed diatur JS, tidak ada di CSS/HTML); durasi autoplay carousel (tidak terkonfigurasi di HTML); durasi dialog cookie (di-render JS, tidak ada di CSS yang terambil); durasi video Vimeo.
- Catatan: (1) hero ternyata memuat iframe Vimeo (autoplay=1&loop=1&muted=1&controls=0) — berbeda dari observasi browser batch 46 yang mencatat iframe itu kosong/tanpa source; §8A baris 21 dibiarkan "tidak tercatat", perlu verifikasi ulang saat observasi berikutnya, bukan keputusan sepihak di sini. (2) strip "ventajas" hero ternyata marquee 32s linear infinite di code — observasi tidak mencatat marquee; §8A baris 25 dibiarkan "tidak tercatat", perlu verifikasi ulang.

## §9. ALUR

- Melihat kamar: homepage → "ROOMS & SUITES" → /en/rooms-suites/ → "Discover" → /en/rooms/deluxe/.
- Booking: homepage → bar booking → "SELECT DATES" / "OCCUPANCY" → "CONFIRM" → "BOOK NOW" (tidak diuji; harga tidak tampil tanpa pemilihan tanggal).
- Kontak: footer "Contact" → /en/contact/ (tidak ada form kontak; hanya email/telepon/alamat).
- Newsletter: footer → "Email*", "Name*" → "SEND" (tidak diisi).

## §10. RESPONSIF

- Hanya diamati di desktop. Layout mobile/tablet tidak terverifikasi.

## §11. YANG TIDAK ADA

- Tidak ada harga kamar, plan, atau tarif; tidak ada halaman pricing; tidak ada loader; tidak ada video; tidak ada pop-up atau modal selain dialog cookie; tidak ada form kontak; tidak ada counter, marquee, typing, atau gerakan fade yang terverifikasi.

## §12. YANG BELUM PASTI

- "Reject" / "Cookie Settings" / "Accept" cookie; alur booking, pemilihan tanggal/okupansi, dan harga apa pun setelah pemilihan; "TOUR 360"; link kamar individual selain Deluxe; sub-halaman nav "FOUNDER & HISTORY", "LOCATION & NEIGHBOURHOOD", "POOL", "GET TOGETHER", "WELLNESS", "GALLERY", "RESTAURANT CAN BO", "LA TERRAZA DEL Northbound Co", "PRIVATE DINING", "CHRISTMAS 2026", "PARTNERSHIP", "BARCELONA: SEE, EAT & DO", "PASSION FOR ART", "ICE BCN", "ISE BCN", "MWC BCN"; link kartu What's On / Casa Lola; pengiriman newsletter; link sosial; pergantian bahasa; link telepon/email; footer "Work with us", "Press", "Sustainability", "Faqs", "Ethics line", "Cookies policy", "Privacy policy", "Legal notice"; nama logo award; autoplay/durasi video; timing loader; efek hover; dan layout mobile.
- CATATAN REPLIKA: "LOCAL SAVY" dieja seperti aslinya ([sic]) — replika apa adanya. Harga kamar tidak diinventarisasi. "TOUR 360" direplika sebagai tombol + catatan belum terverifikasi. Iframe kosong di grup slide hero "1 / 5" dicatat sebagai belum terverifikasi, tidak direplika sebagai video. Tab hero ("HOME", "DESIGN", "DELIGHTS", "WELLBEING", "EVENTS") di replika mengganti slide hero — pemetaan tab-ke-slide tidak terverifikasi di situs asli. Slide carousel ke-8 "Rooms & Suites" dan slide ke-5/6 "What's On" memakai placeholder jujur karena hanya 7 tipe kamar dan 4 kartu yang teramati, sedangkan hitungan carousel asli menunjukkan 8 dan 6 slide. Tombol cookie di replika menutup dialog — perilaku ini tidak terverifikasi di situs asli.
