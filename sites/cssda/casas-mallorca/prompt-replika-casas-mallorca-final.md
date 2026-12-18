# PROMPT FINAL — REPLIKA Pica Collective Nine

Bangun ulang website Pica Collective Nine (https://picacollectivenine.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan perbaiki typo asli. Jangan ubah angka/harga/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Jangan ubah model interaksi. Foto/gambar berhak cipta diganti placeholder yang paling mirip dan dicatat di laporan beda. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag <video> — video asli diganti panel berlabel animasi, bukan tag video). Jangan tulis kode mata uang tiga huruf "USD" di build (tulis deskriptif bila perlu).

# SPESIFIKASI REPLIKA — Pica Collective Nine

- URL: https://picacollectivenine.example
- Jenis situs: real estate / agensi properti mewah (marketplace/direktori listing)
- Tanggal observasi: 26 Nov 2026
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Pica Collective Nine
- URL: https://picacollectivenine.example
- Jenis situs: real estate — agensi properti mewah independen di lembah Sóller, Pica Collective Nine (sejak 1995)
- Tanggal observasi: 26 Nov 2026
- Judul halaman: "Home | Pica Collective Nine"

## §2. PETA SITUS

Situs BANYAK HALAMAN: homepage + arsip Properties + About Us + Blog/News + Contact live; halaman 404 untuk /pricing dan /careers.

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage | / | — |
| Properties (arsip) | /properties/ (filter SALE diterapkan) | Nav "PROPERTIES" |
| Property detail (Finca) | /properties/mediterranean-finca-... (ref CM-S01.938) | Klik slide carousel (tidak sengaja) |
| About Us | /about-us/ (redirect dari /about) | Nav "ABOUT US" |
| About (redirect) | /about | Diketik langsung — redirect ke /about-us/ |
| Blog / News | /blog/ | Nav "NEWS" |
| Contact | /contact/ | Tombol "CONTACT" |
| Pricing | /pricing | Diketik langsung — 404: judul "Page not found | Pica Collective Nine", H1 "The page can’t be found.", teks "It looks like nothing was found at this location."; URL tetap https://picacollectivenine.example |
| Careers | /careers | Diketik langsung — 404, H1/teks yang sama seperti /pricing; URL tetap https://picacollectivenine.example |

Catatan peta situs:

- Tidak ada halaman pricing/plans dan tidak ada halaman jobs/careers.
- Tidak ada sign-in di situs dan tidak ada yang dicoba.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Putih | #FFFFFF | Latar halaman |
| Hitam | #111111 | Teks utama, header |
| Emas / cokelat muda | #C9A96A | Aksen mewah (perkiraan visual) |
| Abu-abu | #6B7280 | Teks sekunder |
| Abu-abu pucat | #F3F4F6 | Latar section bergantian |

## §4. TIPOGRAFI

- Font display: serif elegan (teramati) untuk H1 "Discover unparalleled beauty in Pica Collective Nine".
- Font isi: sans-serif (teramati), berat regular.
- Berat font persis tidak terverifikasi — perkiraan visual, bukan nilai stylesheet.

## §5. LAYOUT UMUM

- Homepage: header (logo "Pica Collective Nine" / "REAL ESTATE", nav, pemilih bahasa "EN", tombol "CONTACT"), hero dengan panel pencarian di bawahnya, lalu section lokasi, properti eksklusif, layanan, properti terbaru, testimoni, strip statistik, CTA, newsletter, berita, footer panjang.
- Lebar konten container dengan padding sisi; section bergantian latar putih dan abu-abu pucat.

## §6. URUTAN SECTION PER HALAMAN

Homepage (https://picacollectivenine.example):

1. Header — logo "Pica Collective Nine" / "REAL ESTATE"; nav "OWNERS", "PROPERTIES", "LOCATIONS", "ABOUT US", "NEWS"; pemilih bahasa "EN" (dengan "DE", "ES", "FR"); tombol "CONTACT".
2. Hero — H1 "Discover unparalleled beauty in Pica Collective Nine"; subtext (diringkas): agensi bertujuan mendefinisikan ulang real estate mewah dengan keanggunan dan keaslian serta membantu pengunjung menemukan properti impian di pulau itu; tanpa tombol CTA hero.
3. Pencarian — "Find your dream home in seconds"; "RENT"/"SALE", "PRICE", "LOCATION", "PROPERTY TYPE", "BATHROOMS", "BEDROOMS"; tombol "FIND".
4. Lokasi — "EXPLORE THE MOST BEAUTIFUL PLACES OF Pica Collective Nine" / "Find your perfect home in your ideal location"; "Sóller", "Puerto de Sóller", "Fornalutx", "Deia", "Palma", "Escorca"; masing-masing "VIEW MORE".
5. Properti eksklusif — "EXCLUSIVE PROPERTIES" / "Discover exclusive homes and luxury properties in Pica Collective Nine"; 4 listing, masing-masing dengan carousel gambar dan "VIEW MORE".
6. Layanan — "OUR SERVICES" / "We make it easy for you"; "Selling", "Buying", "Renting", "Legal & tax advice", "Concierge".
7. Properti terbaru — "LATEST PROPERTIES" / "Browse our latest listings"; 8 listing, masing-masing "VIEW MORE".
8. Testimoni — "WHAT OUR CLIENTS SAY" / "Real stories from happy homeowners"; 3 testimoni.
9. Strip statistik — "35+", "700+", "5" (label tidak sepenuhnya terbaca); lalu "EXCELLENCE AND PROFESSIONALISM" / "Looking for a Real Estate agency that goes the extra mile?" / tombol "Get in touch".
10. Newsletter — "BE PART OF Pica Collective Nine'S MOST EXCLUSIVE REAL ESTATE COMMUNITY" / "Join our newsletter" — "Sign up to receive our latest listings and news."
11. Berita — "NEWS" / "News"; 3 artikel (lihat §7).
12. Footer — "Be ahead of everyone else and get the latest offers" + form newsletter ("SUBMIT"); "Browse properties by location" (9 tautan lokasi); "Find properties" (4 tautan); "Connect With Us" ("Instagram", "Facebook"); "Contact" ("+34 971 638011", "hello@picacollectivenine.example", "41 Carrer sa Lluna, 07100 Sóller"); "Copyright Pica Collective Nine © 2024 - Web design by Xiomara Pérez"; "Legal Notice", "Cookies Policy", "Privacy Policy".

Arsip Properties (/properties/, filter SALE): H1 "Find your dream home in Pica Collective Nine"; subtext "Unlock your dream lifestyle with our handpicked selection of exquisite properties for sale and rent."; bar pencarian/sortir/filter; 24 kartu listing, masing-masing dengan carousel gambar, beds/baths/m², dan "VIEW MORE".

About Us (/about-us/): H1 "Pica Collective Nine"; H2 "Real Estate of Mind"; subtext (diringkas): agensi keluarga independen yang hangat dan ramah di lembah Sóller sejak 1995; "Our values" ("Trust", "Passion", "Quality", "Professionalism", "Customer care"); "OUR OFFICE" / "Over 35 years of experience in the Sóller valley"; "Meet the team" ("Cristina", "Joan", "Mar", "Marc", "María", "Margalida"); "OUR CLIENTS" / "What our clients say".

Blog (/blog/): H2 "News"; 3 artikel, semua "READ MORE" (lihat §7).

Contact (/contact/): eyebrow "ANY QUESTIONS?", H2 "Contact us"; detail kontak seperti footer; form (lihat §8).

## §7. PER SECTION

- Hero: H1 "Discover unparalleled beauty in Pica Collective Nine". Tanpa tombol CTA hero; panel pencarian berada di bawah hero.
- Pencarian: "Find your dream home in seconds". Opsi "RENT"/"SALE", "PRICE", "LOCATION", "PROPERTY TYPE", "BATHROOMS", "BEDROOMS". Tombol "FIND". Rentang pencarian: "0 €" sampai "10.000.000 €".
- Lokasi: 6 lokasi — "Sóller", "Puerto de Sóller", "Fornalutx", "Deia", "Palma", "Escorca"; masing-masing "VIEW MORE".
- Properti eksklusif (4 listing): harga yang tercatat di homepage — "2,600,000 €", "1,390,000 €", "2,150,500 €", "3,500,000 €". Masing-masing dengan carousel gambar dan "VIEW MORE".
- Layanan (5): "Selling", "Buying", "Renting", "Legal & tax advice", "Concierge".
- Properti terbaru (8 listing): harga yang tercatat di homepage — "1,100,000 €", "900,000 €", "3,200,000 €", "700,000 €" (4 harga tercatat; 4 kartu lain harganya tidak tercatat saat observasi — lihat §12).
- Testimoni (3): hanya heading "WHAT OUR CLIENTS SAY" / "Real stories from happy homeowners" yang tercatat; isi testimoni tidak tercatat verbatim.
- Statistik: angka "35+", "700+", "5" — label tidak sepenuhnya terbaca di tampilan.
- Berita (3 artikel): "Moving to Pica Collective Nine: A Comprehensive Guide for Relocating to the Island" ("April 15, 2024"); "Buying Property in Pica Collective Nine: The Ultimate Guide" ("April 8, 2024"); "Unveiling the Enchanting Charms of Pica Collective Nine: Discovering the Island's Hidden Gems" ("April 1, 2024"); masing-masing "READ MORE".
- Arsip Properties (halaman pertama, SALE): harga "745,000 €", "1,800 €/month", "950,000 €", "795,000 €", "490,000 €", "899,000 €", "1,500,000 €", "2,500 €/month", "1,200,000 €", "0 €" (sebuah "PRIVATE LISTING"), "1,080,000 €", "450,000 €", "750,000 €", "1,380,500 €".
- Detail properti (Finca, ref "CM-S01.938"): "Mediterranean Finca with Breathtaking Panoramic Views, Swimming Pool and Spectacular Sunsets in Fornalutx", "Fornalutx", "2,600,000 €"; form "Contact us" dengan field yang sama seperti contact form.
- Harga: semua dalam euro (€); tidak ada harga plan/langganan di mana pun.
- DISKREPANSI yang teramati: "Exclusive Villa in the Sóller Valley" ditampilkan sebagai "2,150,500 €" di homepage tapi "1,380,500 €" di arsip — kedua nilai direplika persis seperti di masing-masing halaman.

## §8. KOMPONEN & INTERAKSI

- Carousel gambar: 12 region "Image Carousel" di homepage dan 24 di arsip Properties, masing-masing dengan tombol "Previous slide"/"Next slide". Gerakan slide TIDAK terverifikasi (klik yang ditujukan ke kontrol "Next slide" malah mengikuti link slide dan membuka halaman detail properti).
- Panel pencarian: filter "RENT"/"SALE", "PRICE", "LOCATION", "PROPERTY TYPE", "BATHROOMS", "BEDROOMS", tombol "FIND" — fungsi pencarian tidak diuji.
- Pemilih bahasa: "EN" dengan opsi "DE", "ES", "FR" — pergantian bahasa tidak diuji.
- Dropdown nav ("OWNERS", "PROPERTIES", "LOCATIONS", "ABOUT US") — tidak diklik/diuji.
- Form newsletter: label "Correo electrónico", field "Enter your Email", checkbox "GPDR I agree to the use of my data acording to the privacy policy" (ejaan seperti yang ditampilkan), tombol "SUBMIT" — pengiriman tidak diuji.
- Contact form: field "New Form", "FIRSTNAME", "LASTNAME", "EMAIL", "PHONE NUMBER", "I WOULD LIKE TO", "MESSAGE", "PRIVACY POLICY", tombol "SEND" — pengiriman tidak diuji.
- Form "Contact us" halaman detail properti: field yang sama seperti contact form — pengiriman tidak diuji.
- Tidak ada loader, tidak ada video, tidak ada cookie banner/pop-up/modal.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Tombol "Previous slide" / "Next slide" carousel tampil | Tampil | Tombol "Previous slide" dan "Next slide" terlihat di tiap region "Image Carousel" (12 di homepage, 24 di arsip Properties) | tidak tercatat | V |
| 2 | Perpindahan slide carousel | Klik "Next slide" / "Previous slide" | Gerakan slide TIDAK terverifikasi — klik yang ditujukan ke kontrol "Next slide" malah mengikuti link slide dan membuka halaman detail properti | tidak tercatat | B |
| 3 | Scroll halaman manual | Scroll | Scrolling manual dari atas ke bawah; tidak ada gerakan otomatis yang terlihat | tidak tercatat | V |
| 4 | Hover / dropdown nav (OWNERS, PROPERTIES, LOCATIONS, ABOUT US) | Hover / klik | Dropdown nav tidak diklik/diuji — isi dan perilakunya belum terverifikasi | 300ms (max-height/transform, dropdown .elementor-nav-menu--dropdown); 400ms (link nav, .elementor-nav-menu a) | B |
| 5 | Pergantian bahasa EN / DE / ES / FR | Klik pemilih bahasa | Pemilih bahasa tidak diuji — pergantian bahasa belum terverifikasi | tidak tercatat | B |
| 6 | Filter pencarian (FIND, PRICE, LOCATION, PROPERTY TYPE, BATHROOMS, BEDROOMS) | Klik "FIND" | Pencarian, slider harga, filter sortir, dan semua filter lain tidak diuji | tidak tercatat | B |
| 7 | Pengiriman form newsletter | Klik "SUBMIT" | Pengiriman newsletter tidak diuji | tidak tercatat | B |
| 8 | Pengiriman contact form | Klik "SEND" | Pengiriman contact form tidak diuji | tidak tercatat | B |
| 9 | Pengiriman form "Contact us" halaman detail properti | Klik "SEND" | Pengiriman form detail properti tidak diuji | tidak tercatat | B |
| 10 | Label statistik "35+", "700+", "5" ter-reveal | Scroll masuk viewport | Angka statistik terlihat ("35+", "700+", "5") tetapi labelnya tidak sepenuhnya terbaca — label belum terverifikasi | tidak tercatat | B |
| 11 | Loader / preloader muncul | Page load | TIDAK ADA loader atau preloader; load awal dan kedua reload langsung menampilkan hero | tidak tercatat | X |
| 12 | Video diputar | Otomatis / klik | TIDAK ADA video di halaman mana pun yang dibuka | tidak tercatat | X |
| 13 | Cookie banner / pop-up / modal muncul | Page load | TIDAK ADA cookie banner, pop-up, atau modal di halaman mana pun yang dikunjungi | tidak tercatat | X |
| 14 | Marquee bergerak | Otomatis saat halaman terlihat | TIDAK ADA marquee di situs ini | tidak tercatat | X |
| 15 | Counter animasi | Scroll masuk viewport | TIDAK ADA counter animasi yang terlihat bergerak selama observasi | tidak tercatat | X |
| 16 | Efek typing / fade | Page load | TIDAK ADA efek typing atau fade yang teramati | tidak tercatat | X |


Documented: 2 movement(s). Not observed: 14 movement(s).

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://picacollectivenine.example — dicek terminal 27 Nov 2026, homepage 475.181 byte, CSS 36 file, total 797.369 karakter.
- Font: Cormorant (serif, H1) + Work Sans (sans) — Google Fonts (css?family=Cormorant / Work Sans); tidak ada woff2 di HTML mentah.
- Warna token: #ffffff (26×), #d0d0d0, #eeeeee, #efefef, #3d7bb1, #69727d, #5897fb, #3f444b (paling sering di CSS).
- Prompt box / elemen utama: form pencarian Elementor (tidak ada inline style transition pada form); H1 `<h1 class="elementor-heading-title elementor-size-default">` ukuran var(--e-global-typography-cfb411f-font-size) = 5em desktop / 3,5rem / 2,5rem.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Dropdown nav | 300ms | (tanpa easing, max-height/transform) | .elementor-nav-menu--dropdown, CSS |
  | Link nav (hover) | 400ms | (tanpa easing) | .elementor-nav-menu a, CSS |
  | Wrapper carousel (Swiper) | tidak tercatat | — | transition-property:transform di CSS; durasi slide di-set JS Swiper, bukan di CSS |
  | Efek fade "view more" (jet-tricks) | 500ms | cubic-bezier(0.26, 0.69, 0.37, 0.96) | .jet-tricks-fade-effect, CSS |
  | Spinner/preloader library (jet-smart-filters dots) | 0.6s–2s | ease-in-out / linear | CSS library (bukan gerakan §8A) |
  | Transisi umum | 150ms–500ms | linear / ease | CSS |
- Layout & mobile: breakpoint max-width 767px / 1024px (Elementor), min-width 768px; container Elementor (max-width spesifik tidak tercatat); radius tersering 3px / 4px / 5px; prefers-reduced-motion ada (2 aturan).
- Yang BELUM TERAMATI: durasi perpindahan slide carousel (Swiper, JS); durasi pergantian bahasa Weglot (tidak ada transition di CSS); durasi filter FIND; durasi pengiriman form; durasi reveal statistik (counter dihitung JS; tidak ada widget elementor-counter di HTML).

## §9. ALUR

- Pencarian properti: pilih "RENT"/"SALE" → "PRICE" → "LOCATION" → "PROPERTY TYPE" → "BATHROOMS" → "BEDROOMS" → klik "FIND". (Alur tidak diuji sampai hasil — lihat §12.)
- Kontak: isi "FIRSTNAME", "LASTNAME", "EMAIL", "PHONE NUMBER", "I WOULD LIKE TO", "MESSAGE", centang "PRIVACY POLICY" → klik "SEND". (Pengiriman tidak diuji.)
- Newsletter: isi "Enter your Email", centang GDPR → klik "SUBMIT". (Pengiriman tidak diuji.)

## §10. RESPONSIF

- Hanya diamati di desktop. Layout mobile/tablet tidak terverifikasi.

## §11. YANG TIDAK ADA

- Tidak ada halaman pricing/plans; tidak ada halaman jobs/careers; tidak ada loader; tidak ada video; tidak ada cookie banner, pop-up, atau modal; tidak ada tombol CTA hero; tidak ada sign-in.

## §12. YANG BELUM PASTI

- Label statistik homepage ("35+", "700+", "5") hanya sebagian terbaca dan tidak dikutip sebagai label terverifikasi.
- Isi testimoni di luar heading tidak tercatat verbatim — replika memakai placeholder jujur berlabel "isi testimoni belum terverifikasi".
- Judul listing individual (selain Finca "Mediterranean Finca with Breathtaking Panoramic Views, Swimming Pool and Spectacular Sunsets in Fornalutx" dan "Exclusive Villa in the Sóller Valley") tidak tercatat verbatim — kartu listing memakai label lokasi generik + harga yang tercatat; 4 kartu "LATEST PROPERTIES" dan 10 kartu arsip yang harganya tidak tercatat memakai label "Harga tidak tercatat saat observasi".
- Gerakan slide carousel tidak terverifikasi — klik "Next slide" malah membuka halaman detail properti.
- Dropdown nav, pemilih bahasa, pencarian "FIND", slider harga, filter sortir, link "VIEW MORE" / "READ MORE" / "Get in touch", halaman lokasi, "Legal Notice", "Cookies Policy", "Privacy Policy", link Instagram/Facebook, pengiriman newsletter dan contact form, serta tampilan mobile/responsive belum terverifikasi.
- Diskrepansi harga "Exclusive Villa in the Sóller Valley": "2,150,500 €" di homepage vs "1,380,500 €" di arsip — kedua nilai direplika apa adanya.
