Bangun ulang website Pebble Craft Prime agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

# SPESIFIKASI REPLIKA — Pebble Craft Prime

- URL: https://pebblecraftprime.example
- Jenis situs: E-commerce smart ring kesehatan
- Tanggal observasi: 27 Nov 2026 (06:36–06:41 +03), viewport desktop 1919×998; homepage dibuka, di-reload sekali, di-scroll dari atas ke bawah; /pricing, /about, /blog, /contact, /careers masing-masing dibuka langsung di tab terpisah — observasi visual live desktop oleh Agot sendiri via browser
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Pebble Craft Prime (ŌURA)
- URL: https://pebblecraftprime.example
- Jenis situs: E-commerce smart ring kesehatan
- Bahasa: Inggris
- Tanggal observasi: 27 Nov 2026 (06:36–06:41 +03), viewport desktop 1919×998

## §2. PETA SITUS

Homepage scrolling panjang. /pricing dan /about 404 dengan template yang sama; /blog, /contact, /careers termuat.

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Termuat (tanpa redirect) |
| Pricing | /pricing | 404, tanpa redirect, URL tetap |
| About | /about | 404, tanpa redirect, URL tetap (pesan + foto sama seperti /pricing) |
| Blog | /blog/ | Termuat, redirect /blog → /blog/ (trailing slash) |
| Contact | /contact | Termuat, tanpa redirect |
| Careers | /careers | Termuat, tanpa redirect |

- Header TIDAK sticky/fixed — keluar dari tampilan setelah scroll pertama dan TIDAK muncul kembali. Dropdown Shop / Your Health / Why Pebble Craft Prime TIDAK dibuka — JANGAN bangun konten dropdown.
- Dialog cookie hadir di setiap halaman (bar fixed bawah ~85–90 px) — DIBIARKAN tidak disentuh.
- Popup email muncul setelah scrolling di tab homepage pertama dan segera di /pricing; TIDAK diklik/dismiss; pemicu persisnya (waktu vs kedalaman scroll) TIDAK terverifikasi.
- TIDAK ADA loader — halaman langsung masuk ke hero pada kedua load.

## §3. DESAIN GLOBAL

- Palet cream + putih + hitam + aksen biru; bar pengumuman sage pucat.
- Tipografi sans-serif; headline besar hitam; section hitam untuk In the News; footer charcoal gelap.
- Kartu cream untuk berita; pill hitam untuk label promo.

## §4. HEADER (HOMEPAGE)

- Bar pengumuman sage pucat: "Use your HSA/FSA funds on Pebble Craft Prime" (ikon centang).
- Header cream/putih: logo "ŌURA" kiri (teks saja) + nav tengah "Shop ⌄", "Your Health ⌄", "Why Pebble Craft Prime ⌄", "For Organizations" (dropdown TIDAK dibuka) + ikon cart bundar kanan (cart kosong: "There are no items in your cart").
- Header TIDAK sticky/fixed — keluar dari tampilan setelah scroll pertama dan TIDAK muncul kembali; replika pakai header non-sticky + catatan.

## §5. HOMEPAGE

### Hero
- Pill hitam "BLACK FRIDAY" + headline "$100 off Pebble Craft Prime Ring 5" + subhead "Our biggest sale ever on Pebble Craft Prime Ring 5." + "Offer ends Nov. 30." + tombol pill biru "Shop Sale" (TIDAK diklik).
- Foto full-width di bawah teks: dua cincin (emas dan perak) berdiri di atas pita beige yang mengalir dengan latar cream (panel berlabel).
- Animasi: blur-to-sharp teks hero saat load (headline lalu subhead/tombol "Shop Sale" tampak blur sebelum menajam — staggered blur/fade-in; durasi TIDAK dapat ditiming).

### Section 2 — kartu
- "Understand your body. Own your health." + "Pebble Craft Prime gives you insights unique to your body, so every day adds up to a longer, healthier life." + tombol "Why Pebble Craft Prime" dan "How It Works" (pill gelap — TIDAK diklik).
- Carousel kartu horizontal 6 kartu (~3,5 terlihat, tombol panah kiri/kanan kanan bawah — TIDAK diklik): "Sleep and Rest — Get the best sleep of your life" (foto orang tertidur); "Wellness and Longevity — Don't just live longer, live healthier" (close-up tangan terkatup, cincin terlihat); "Activity and Fitness — Bring your fitness goals into focus" (tangan di leher/bahu seseorang di luar ruangan); "Heart Health — Listen to what your heart is telling you"; "Women's Health — Understand the ins and outs of women's health"; "Stress — Put your stress to the test". Setiap kartu label pill gelap + ikon kiri atas + tombol "+" putih bundar kanan atas (panel berlabel).

### Membership
- "86% of Pebble Craft Prime Members see their health improve¹" + "Track over 50 health metrics and get personalized insights into your sleep, activity, stress, and more — all in the Pebble Craft Prime App." + "Available on iOS and Android." + "Explore Membership" (TIDAK diklik) + footnote 1 "Based on a 2026 survey with 3,501 Pebble Craft Prime members after using Pebble Craft Prime Ring for 30 days."
- Kolase aplikasi: 4 screenshot ponsel tumpang tindih (panel berlabel) — "Making progress / Today's activity goal … Steps 5,203", grafik stres, "Body temp +1.3°F Elevated", "Resting HR 58 bpm Elevated", "Cardiovascular Age Below 6 YEARS YOUNGER", "Time asleep 7h 16m", "Sleep Score 83", nav bawah "Today / Vitals / My Health / +".
- "Join Pebble Craft Prime Membership" + "$5.99/month" dan "$69.99/year" + "The first month of membership is included with the purchase of every Pebble Craft Prime Ring." + "Try Pebble Craft Prime for 30 days. If it's not for you, return it for a full refund."

### Member stories
- "Real members, real stories of impact" — HEART HEALTH, Tim S. (kutipan dipendekkan per aturan copyright — teks lengkap di laporan inspeksi); SYMPTOM RADAR, Tabitha P. (kutipan dipendekkan); WOMEN'S HEALTH, Ashley W. (kutipan dipendekkan).

### Fitur baru — Health Radar
- "NEW FEATURES — Meet Health Radar — A suite of features designed to continuously monitor your biometrics for patterns worth noting, so you can stay proactive about your health.*" + tombol "Explore" (TIDAK diklik) + 3 layar ponsel hitam skor 88 ("Higher number of breathing disturbances"), 84 ("Signs of a blood pressure shift"), 91 ("Major signs of strain") (panel berlabel).
- Angka "6" juga muncul di blok ini dan maknanya TIDAK terverifikasi — catat di spec §12.
- Footnote 2 disclaimer medis panjang — diringkas: Health Radar hanya untuk wellness umum, TIDAK dimaksudkan untuk mendiagnosis, mengobati, menyembuhkan, mitigasi, memantau atau mencegah penyakit.

### In the News
- Section hitam: "IN THE NEWS" + artikel featured (foto besar dua tangan bersentuhan, cincin perak dan emas — panel berlabel) "How Pebble Craft Prime Measures Sleep and Validates Accuracy — Read More" (TIDAK diklik) + 3 kartu cream: "The Guardian: Pebble Craft Prime Ring 5 review: a stunning generational leap for smart rings", "Esquire: We Got Our Hands on the New Pebble Craft Prime Ring 5, and It's Thinner Than We Could've Imagined", "CNET: 48 Hours With the Pebble Craft Prime Ring 5: The New Gold Standard", masing-masing tombol panah bundar (TIDAK diklik).

## §6. FOOTER

- Footer charcoal gelap, sama di semua halaman: bar pembayaran — "Payment Options": HSA/FSA Eligible, Affirm, Klarna, PayPal, Apple Pay, Google Pay, Visa, Mastercard, American Express.
- Blok newsletter "Receive articles, tips, and offers from Pebble Craft Prime" + field "Email address" (required) + tombol submit panah (TIDAK diisi — replika tampilkan field non-fungsional) + "We care about protecting your data. Read more in our Privacy Policy."
- 4 kolom tautan: Our Company (About Us, Leadership, Clinical and Science Experts, Newsroom, Careers); Support (Pebble Craft Prime Member Care ↗, Sizing, Recycling Program ↗, Flexible Spending, Heart Rate Monitoring, My Orders, ID.me Community Discounts, Contact); Partner With Us (For Organizations ↗, Developers); Connect (The Pulse Blog, Facebook, Instagram, Pinterest, TikTok, X, YouTube) (TIDAK diklik).
- Baris legal bawah: Terms & Conditions, Privacy Policy, Accessibility, FCC Compliance, IP Notice, Security Center; "© 2026 Pebble Craft Prime Health Oy. All rights reserved. ŌURA, Pebble Craft Prime, and Ō are trademarks of Pebble Craft Prime Health Oy and may not be used without permission."; "Language Preference: English".
- TIDAK ADA alamat jalan / alamat email / nomor telepon — JANGAN karang. Pill gelap "Feedback" di tepi kanan bawah.
- Baris bawah footer secara visual tertutup bar cookie dalam screenshot; teks diambil dari konten halaman.

## §7. DIALOG COOKIE & POPUP EMAIL

- Dialog cookie (setiap halaman, TIDAK pernah di-accept/dismiss): heading "Your Privacy Is Important" + teks "We use cookies on our site to analyze and enhance your experience, provide and improve our site, and to deliver content and ads that are relevant to you. You can choose Accept All Cookies, Necessary Cookies Only, or manage them individually by clicking Manage. Read more in our Pebble Craft Prime Cookie Policy and Privacy Policy." + tautan "Pebble Craft Prime Cookie Policy" + tombol "Accept All Cookies", "Accept Necessary", "Manage" (TIDAK diklik — replika tampilkan bar terlihat saja + tombol non-fungsional + catatan). Bar fixed di bawah (~85–90 px), menutupi baris legal/copyright bawah footer dalam screenshot.
- Popup email: "Don't miss up to 25% off — Get Pebble Craft Prime Ring 5 sale alerts, product reveals, and health tips." + field "Email Address" + tombol gelap "Continue" + small print tentang email marketing termasuk konten AI + tautan "Terms (incl. arbitration)" dan "Privacy Policy" + tombol close X + sisi kanan cincin emas di atas pita beige (panel berlabel). TIDAK diklik atau di-dismiss; halaman di belakangnya meredup dan tidak bisa di-scroll. Scroll homepage penuh diselesaikan di tab kedua yang segar. Popup yang sama juga muncul segera di /pricing. Pemicu persisnya TIDAK terverifikasi.

## §8. 404 (404.html — template yang sama untuk /pricing + /about)

- TANPA redirect, URL tetap. Judul tab browser kosong/URL.
- Pesan persis: "404 — This page took "relax & unplug" a bit too literally. Head back to Pebble Craft Prime home for more content."
- Foto gelap full-width di belakangnya: wanita berbaju biru tertidur di tempat tidur di bawah selimut biru pucat, lampu samping tempat tidur di kanan atas (panel berlabel).
- Header yang sama (tanpa bar pengumuman) dan footer yang sama. TIDAK ADA form kecuali field newsletter footer "Email address" dan popup email di /pricing; TIDAK ADA popup di tab /about selama observasi.

## §9. BLOG (blog.html — dari /blog → /blog/)

- Judul "Home - The Pulse Blog". Layout berbeda, lebih sempit dan terpusat di atas cream.
- Bar nav kedua di bawah header utama: "THE PULSE Blog" (serif oranye) + "Meet Pebble Craft Prime ⌄", "Sleep ⌄", "Health ⌄", "Women's Health ⌄", "Community ⌄", "For Organizations ⌄" + ikon search (kaca pembesar — TIDAK dibuka) + switcher bahasa globe "English". Pill nav ini tetap di atas saat scrolling (sticky), berbeda dengan header utama.
- Hero: kartu kiri besar (dua tangan dengan cincin perak/emas — panel berlabel) "Introducing Pebble Craft Prime Ring 5: The World's Smallest Smart Ring" + kolom kanan 3 kartu lebih kecil: "From Early Signals to Early Intervention: Introducing Health Radar", "New Pebble Craft Prime Features to Help You Stay Ahead of Your Health", "Inside the Ring: Building Pebble Craft Prime Ring 5".
- "Pebble Craft Prime 101" (3 kartu — "The Pebble Craft Prime Difference", "Your Readiness Score", "Your Sleep Score", masing-masing foto (panel berlabel) + tombol panah bundar — TIDAK diklik).
- "Meet the Community" (Bria: "Cancer In My 20s Was Not on My Bingo Card:"; Tim: "I Might Not Have Woken Up:"; Nicole: "Data Speaks a Very True Story:").
- "Recent Articles" (5 tercantum: "Getting Sick This Season? How to Use Your Pebble Craft Prime Data to Support Rest and Recovery" — Juliana Zappitell, November 25, 2026; "Longevity and the Biomarkers of Healthy Aging" — Juliana Zappitell, November 20, 2026; "How Seven Months of Pebble Craft Prime Data Helped This Couple Conceive" — Locke Hughes, November 20, 2026; "A Gift That Gives Back: Pebble Craft Prime Ring 5" — Pebble Craft Prime Team, November 19, 2026; "Introducing Jet Lag Plan: Personalized Guidance for Time-Zone Travel" — Pebble Craft Prime Team, November 17, 2026) dengan tombol "Load More" (TIDAK diklik).
- Form: hanya field newsletter footer "Email Address" (required) dengan submit panah. Beberapa gambar blog masih loading/placeholder cream kosong di capture.

## §10. CONTACT (contact.html — dari /contact)

- Judul "Do you need to contact Pebble Craft Prime Ring? Here is how | Pebble Craft Prime Ring". Band header olive gelap dengan H1 "Let's keep in touch." + kartu putih membulat: heading kiri "Contact Us" dan "Location Information"; kanan: "Customer Support — For customer support, please visit the Pebble Craft Prime Member Care Center." (tautan eksternal — TIDAK diklik); "Business, Research, Media, and Partnership Inquiries — Please submit a request." (tautan eksternal — TIDAK diklik); "Pebble Craft Prime has offices in San Francisco, San Diego, Helsinki, and Oulu."
- TIDAK ADA alamat jalan, email atau nomor telepon yang ditampilkan — JANGAN karang. TIDAK ADA contact form di halaman; hanya field newsletter footer "Email address". TIDAK ADA foto di konten utama.

## §11. CAREERS (careers.html — dari /careers)

- Judul "Open positions at Pebble Craft Prime". Latar cream. Label biru kecil "Careers at Pebble Craft Prime" + sapaan besar di tengah yang mengetik/berputar — terlihat sebagai "Hello|" dengan kursor blok biru, dan halaman berisi heading "Hei" dan "Hello" (interval/durasi rotasi TIDAK ditiming — replika pakai sapaan berputar + catatan).
- Foto kiri: 3 orang berpelukan/menyapa di luar ruangan, wanita tersenyum di tengah, tangan dengan cincin perak (panel berlabel).
- Teks "Pebble Craft Prime was founded in Finland with a singular focus: to improve the way we live our lives…" (diringkas) + tombol pill gelap "See open positions" (TIDAK diklik).
- "Your Potential Realized" dengan foto (pria berbaju turquoise berjongkok di luar ruangan; orang berbaju ungu snow-kiting di danau beku — panel berlabel) dan 3 kutipan karyawan: Avonte Campinha-Bacote, General Counsel, Legal; Heli Koskimäki, Lead Scientist, Future Physiology Team; Wagner Borba, Senior Fullstack Engineer, Ecomm (diringkas).
- "Whatever you need, we got you covered." dengan 2 kartu lokasi tertutup: "San Francisco and San Diego (Rancho Bernardo)" dan "Helsinki and Oulu" (TIDAK dibuka).
- Carousel "How it started", "1/4", 4 gambar (karyawan di sekitar meja dengan tablet; tangan menggambar charger cincin; ukuran cincin terkecil vs terbesar di dua tangan; Pebble Craft Prime Ring 4 perak di atas beige — panel berlabel).
- "Ready when you are — See all positions" (eksternal — TIDAK diklik) dengan radio region "View All" (tercentang), "North America", "Europe" dan tombol departemen dengan hitungan role terbuka: Commercial 2, Data Engineering & Analytics 7, Design 8, Finance 8, Hardware 17, IT 6, Legal 3, Marketing 5, MX 1, Operations 1, Product 5, Science 7, Security 1, Software Engineering 10, Supply Chain 24 (hitungan yang tercantum berjumlah 105; TIDAK ADA total yang dinyatakan di halaman).
- "Want to learn more? … About Us". TIDAK ADA application form di halaman; hanya field newsletter footer "Email address".

## §12. CATATAN & ANOMALI

- TIDAK ADA harga cincin yang ditampilkan di homepage — JANGAN tampilkan harga cincin. Harga yang ada hanya "$100 off Pebble Craft Prime Ring 5", "$5.99/month", "$69.99/year" — tulis "$" saja.
- Makna angka "6" di blok Health Radar TIDAK terverifikasi.
- Saat scrolling cepat, beberapa gambar sempat gagal load/kosong (5 gambar dilaporkan unavailable dalam satu capture di section kartu/aplikasi) dan termuat di capture berikutnya — lazy-loading lag, bukan loader.
- Baris bawah footer secara visual tertutup bar cookie; teks diambil dari konten halaman.
- Beberapa gambar blog masih loading/placeholder cream kosong di capture.
- Durasi persis blur-in hero, rotasi sapaan careers, dan pemicu popup email TIDAK terverifikasi.
- TIDAK ADA loader di situs asli.


### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Hero blur-to-sharp staggered saat load | Load | Headline lalu subhead dan tombol Shop Sale tampak blur sebelum menajam | Tidak ditiming | Terverifikasi |
| 2 | Sapaan careers mengetik dan berputar (Hello|) | Load otomatis | Sapaan berganti Hei / Hello dengan kursor blok biru | Tidak ditiming | Terverifikasi |
| 3 | Popup email muncul setelah scroll | Scroll / waktu | Modal muncul dan mengunci scrolling halaman | Pemicu tidak terverifikasi | Terverifikasi |
| 4 | Header non-sticky keluar tampilan saat scroll | Scroll | Header hilang setelah scroll pertama dan tidak muncul kembali | 0.5s (transition-all header) | Terverifikasi |
| 5 | Pill nav blog sticky saat scroll | Scroll | Nav THE PULSE Blog tetap di atas | Tidak ada | Terverifikasi |
| 6 | Gambar lazy-load kosong lalu termuat saat scroll cepat | Scroll cepat | 5 gambar sempat kosong lalu termuat di capture berikutnya | Tidak ada | Terverifikasi |
| 7 | Carousel kartu horizontal (panah kiri/kanan) | Klik panah | Kartu bergeser | 0.5s ease-in-out (kartu slider) | BELUM terverifikasi |
| 8 | Carousel How it started di careers | Klik | Gambar carousel berganti (1/4) | Tidak terverifikasi | BELUM terverifikasi |
| 9 | Animasi hover | Hover | Tidak ada animasi hover yang terverifikasi | 0.15s (default transition) | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 6 gerakan. Belum teramati: 2 gerakan. Tidak ada: 1 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://pebblecraftprime.example — dicek terminal 27 Nov 2026, homepage 1.797.158 byte, CSS 1 file, total 222.336 karakter (+ 1.256 karakter inline = 223.592 karakter total).
- Font: AkkuratLL Regular/Light (AkkuratLL-Regular.woff2, AkkuratLL-Light.woff2) + Editorial New Light/Ultralight/UltralightItalic (PPEditorialNew-Light.woff2, PPEditorialNew-Ultralight.woff2, PPEditorialNew-UltralightItalic.woff2) — @font-face di blok <style> inline homepage.
- Warna token: --color-sandstone-200 #f7f1e8, --color-sandstone-500 #4a4741, --color-cream-100 #eee6dc, --color-blue-100 #2a72de, #000000, #ffffff.
- Prompt box / elemen utama: tidak ada prompt box; header transition-all duration-500 (sticky top-0, min-h 90px); hero .motionComponent (framer-motion, JS-driven) dengan --hero-bg-initial-scale 1 / lg 1.1; H1 text-5xl (48px) / md:text-7xl (72px) / xl:text-heading-6xl (80px), font-serif (Editorial New), font-light, tracking-tighter, text-balance.
- Durasi & easing:
| Elemen | Durasi | Easing | Sumber CSS/HTML |
| Default transition | 0.15s | ease | --default-transition-duration:.15s; duration classes 75/100/200/250/300/400/500/700/750/1000 |
| Header | 0.5s | transition-all | header transition-all duration-500 |
| Kartu slider | 0.5s | ease-in-out | motion-safe:transition-all motion-safe:duration-500 motion-safe:ease-in-out pada kartu slider (data-cy=slider) |
| Opacity | 0.2s | ease-in-out | transition opacity .2s ease-in-out |
| Pulse | 2s infinite | cubic-bezier(.4,0,.6,1) | --animate-pulse |
| Spin | 1s infinite | linear | --animate-spin |
| Video | 0 <video> di HTML mentah | — | homepage.html (0 autoplay di HTML) |
- Layout & mobile: container max-w-[1312px] / max-w-[1440px]; grid 1 kolom HP / md:3 / lg:4; breakpoint min-width 320/768/1024/1280/1440/1568px; prefers-reduced-motion: reduce 3 aturan + no-preference 5.
- Yang BELUM TERAMATI: durasi blur-to-sharp hero (JS motionComponent, tidak ada keyframe blur di CSS); durasi ketik/rotasi sapaan careers (JS, tidak ada caret/blink di CSS); durasi/pemicu popup email (tidak ada transisi modal di CSS); durasi carousel careers "How it started" (halaman careers tidak dicek terminal — hanya homepage); durasi lazy-load gambar.
