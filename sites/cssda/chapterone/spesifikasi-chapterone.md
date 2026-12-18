# Spesifikasi — Alder Systems Nine (batch 249, #1242)

Situs: https://aldersystemsnine.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## §1 Ringkasan
- Homepage: https://aldersystemsnine.example — judul "Chapter One US | It all starts with literacy". Tidak ada halaman yang redirect ke path berbeda. Setiap navigasi mempertahankan path yang diminta dan mendapatkan query string yang sama "?__geom=✪" — URL akhir beranda https://aldersystemsnine.example (build memakai URL tanpa query string; lihat §12).
- Panel pemblokir: banner cookie ada di beranda dan di setiap sub-halaman, di bawah viewport, dan tetap fixed saat scrolling (terlihat di setiap langkah scroll, dan tetap menutupi footer bawah di paling bawah). Teks persis: "This website uses cookies to ensure you get the best experience on our website." Dengan tiga toggle berlabel "Necessary", "Statistics" dan "Marketing" (ketiganya ditampilkan tercentang di listing) dan tiga tombol: "Allow all", "Allow selection", "Deny all". Ia tidak ditutup, sesuai instruksi, sehingga menutupi bagian bawah footer sepanjang waktu.
- Tidak ada panel pemblokir lain yang terlihat: tidak ada modal, pop-up, sign-in wall, bot check, atau CAPTCHA yang muncul di satu pun dari keenam halaman. Tombol "Login" dan "Register" di header terlihat tetapi tidak dipakai.
- Yang tetap menempel: hanya banner cookie yang tetap fixed. Navigasi/header atas menghilang setelah langkah scroll pertama dan tidak muncul lagi saat scrolling ke bawah.
- Home bekerja: satu tekanan dari footer kembali ke atas, menampilkan header dan hero lagi. Reload bekerja: satu reload mengembalikan beranda yang sama, judul tab yang sama, dan URL akhir yang sama, dengan banner cookie yang sama dan konten atas yang sama. Tidak ada varian setelah reload, kecuali foto hero, yang awalnya tampil sebagai area ungu polos besar dengan gambar masih pending, telah ter-load penuh setelah Home dan setelah reload.
- Gerakan/animasi: tidak ada gerakan atau animasi yang diamati di screenshot diam. Satu-satunya perubahan yang terlihat adalah pemuatan: gambar hero berubah dari pending/ungu polos menjadi foto yang ter-load, dan area hero halaman About masih loading.
- H1: tidak ada H1 di listing halaman. Teks hero yang menonjol "IT ALL STARTS WITH LITERACY" SEEN — terbaca jelas di screenshot — tetapi tidak terdaftar sebagai heading (level tidak diberikan di listing), sehingga level heading-nya tidak dapat diverifikasi dari listing.
- Semua heading dalam urutan halaman (SEEN = terbaca jelas di screenshot; listing-only = ada di listing halaman tetapi tidak terbaca jelas di screenshot): Level 4, SEEN: "At Chapter One, we transform children’s futures with 1:1 reading support at the time they need it most."; Level 3, SEEN: "Learning to read opens up a world of possibilities."; Level 2, SEEN: "WHAT WE DO"; Level 3, SEEN: "High Impact Tutoring"; Level 3, SEEN: "Online Reading Volunteers"; Level 3, SEEN: "Global Free Library"; Level 2, SEEN: "BY THE NUMBERS"; Level 3, SEEN: "A scalable, sustainable program...that works!"; Level 2, SEEN: "LATEST NEWS"; Level 3, SEEN: "Doubling growth in San Francisco"; Level 3, listing-only: "One of the Largest Randomized Control Trials of High Impact Tutoring for Beginning Reading"; Level 2, SEEN: "GET IN TOUCH"; Level 5, SEEN: "Have a question? Our dedicated team is here to help."
- Sub-copy, DIRINGKAS: intro menjelaskan Chapter One menyediakan dukungan membaca 1:1 dan bahwa belajar membaca membuka kemungkinan. Tiga kartu "What We Do" menjelaskan high-impact tutoring, online reading volunteers, dan global free library. "By the Numbers" memberikan angka dampak. Item berita mencakup pertumbuhan di San Francisco dan uji kontrol acak besar. Seksi kontak mengundang pertanyaan dan menautkan untuk menghubungi tim.
- Produk/layanan unggulan, nama dan harga persis: tidak ada produk berharga yang ditampilkan. Ketiga layanan adalah "High Impact Tutoring", "Online Reading Volunteers" dan "Global Free Library", tanpa harga yang tercantum untuk satu pun. Satu-satunya angka uang di beranda ada di "By the Numbers": "$500 average cost per student" (bukan disajikan sebagai harga beli). Angka lain yang terlihat: "6 years helping schools", "13,100+ students served", "100,000+ volunteers trained", "1 million books read", dan "78% of students reading at grade level by the end of Year 2" — angka terakhir juga muncul di listing halaman About. Tanggal berita yang terlihat: "Apr 18, 2025" dan "Jan 31, 2025".
- NAMA testimoni saja: tidak ada yang dapat diamati. Kutipan testimoni terlihat saat scrolling (misalnya kutipan relawan tentang bekerja dengan anak-anak dan kutipan guru tentang kemajuan siswa), tetapi tidak ada nama/atribusi yang terbaca jelas di screenshot dan tidak ada nama testimoni yang muncul di listing teks halaman. Tidak ada teks testimoni yang dikutip di sini, sesuai instruksi.
- Detail kontak footer, string persis: tidak ada alamat pos, nomor telepon, atau alamat email yang ditampilkan di footer. Footer seperti terdaftar/terlihat berisi: "Follow us:" (tautan sosial, tidak ada nama yang terbaca), "© Chapter One 2026", "Website by: Nice and Serious", "Chat provider: LiveChat", "Customer service: HelpDesk", dan tautan "Jobs", "Contact Us", "Donate", "Global Free Library", "Latest News", "Privacy Policy", "Terms of Service". Bagian bawah footer sebagian tertutup banner cookie yang fixed, yang tidak dapat ditutup.
- Jumlah video dan iframe dari listing halaman: 0 video dan 0 iframe terdaftar di beranda. Hero adalah foto diam, bukan video.
- Kegagalan pemuatan / area kosong: gambar hero pending saat pertama dimuat, menyisakan area ungu polos besar di bawah teks hero; ia ter-load penuh setelah Home/reload. Tidak ada gambar gagal lain yang dilaporkan di tampilan beranda; pemeriksaan gambar selain itu menunjukkan gambar decoded dengan 0 pending dan 0 tidak tersedia. Area testimoni menampilkan ruang putih besar di sekitar kutipan pada satu langkah scroll, tetapi tidak ada error yang ditampilkan.

## §2 Struktur halaman
- `index.html` — beranda (header putih + hero oranye "IT ALL STARTS WITH LITERACY" teks polos + foto hero + intro + WHAT WE DO + BY THE NUMBERS + LATEST NEWS + testimoni tanpa nama + GET IN TOUCH + footer + banner cookie fixed; 0 video, 0 iframe).
- `pricing.html` — halaman 404 (H1 "404" SEEN + "Oops! This wasn't supposed to happen! Click below to go back home." + tombol "Homepage" + "GET IN TOUCH").
- `about.html` — halaman About (H1 "OUR STORY" SEEN + ringkasan + 4 H1 listing-only di bawah atas: "OUR MISSION", "78%", "OUR HISTORY", "GET IN TOUCH").
- `blog.html` — halaman 404, identik dengan /pricing (H1 "404" SEEN).
- `contact.html` — halaman Contact (H1 "CONTACT US" SEEN + hello@aldersystemsnine.example + hello@aldersystemsnine.example + "JOB OPPORTUNITIES" + "WANT TO LEARN MORE?").
- `careers.html` — halaman 404, identik dengan /pricing (H1 "404" SEEN) + "Check out our Jobs page for new opportunities!".
- `style.css` — gaya (hero oranye; banner cookie fixed; panel catatan).
- `script.js` — catatan.

## §3 Homepage
- Atas seperti SEEN: header putih dengan logo "Chapter One" di kiri atas (sunburst kuning di atas kata "Chapter One"), navigasi "About Us", "What We Do", "Our Partners", "Impact", "Jobs", "Contact", "Donate", tombol pill "Register" dan "Login", dan pemilih region "US" kuning dengan bendera AS. Di bawahnya, panel hero oranye di kiri dengan teks putih sangat besar "IT ALL STARTS WITH LITERACY" dan tombol kuning "Make a Donation"; di kanan, foto anak membaca bersama orang dewasa. Di bawah hero, band ungu. Foto hero awalnya adalah area kosong ungu polos (gambar pending, 1904×1158) dan ter-load penuh setelah Home/reload.
- H1: tidak ada di listing; teks hero dibangun sebagai teks polos, bukan heading.
- Heading dalam urutan halaman: lihat daftar lengkap di §1 (H4 intro, H3, H2 "WHAT WE DO", 3× H3 layanan, H2 "BY THE NUMBERS", H3, H2 "LATEST NEWS", 2× H3 berita, H2 "GET IN TOUCH", H5).
- Sub-copy: lihat ringkasan di §1 (dukungan membaca 1:1; tiga layanan; angka dampak; berita; kontak).
- Produk/layanan: "High Impact Tutoring", "Online Reading Volunteers", "Global Free Library"; tidak ada harga. Angka uang satu-satunya "$500 average cost per student" (bukan harga beli).
- Testimoni: kutipan terlihat, tetapi TIDAK ada nama; teks tidak dikutip.
- Footer: "Follow us:", "© Chapter One 2026", "Website by: Nice and Serious", "Chat provider: LiveChat", "Customer service: HelpDesk", tautan Jobs, Contact Us, Donate, Global Free Library, Latest News, Privacy Policy, Terms of Service; tidak ada alamat pos, telepon, atau email; bawah sebagian tertutup banner cookie.
- Varian setelah reload: tidak ada, kecuali foto hero yang pending menjadi ter-load penuh.

## §4 Sub-halaman
- /pricing: H1, level 1, SEEN: "404". Panel atas oranye dengan "404" dalam huruf putih besar, lalu "Oops! This wasn't supposed to happen! Click below to go back home." dengan tombol kuning "Homepage". Tidak ada konten pricing di atas; ini halaman 404. Seksi "GET IN TOUCH" muncul di bawah.
- /about: H1, level 1, SEEN: "OUR STORY". Judul tab "Chapter One US | About / Our Story". Pada saat capture, area hero atas adalah persegi panjang hitam kosong (gambar pending, 1904×430) di atas panel ungu "OUR STORY". Sub-copy di atas, diringkas: ia menjelaskan Chapter One sebagai badan amal pendidikan global yang percaya literasi mengubah masa depan anak-anak, didirikan 2015 sebagai turunan dari badan amal Inggris, bekerja di AS, Inggris, dan Kanada. Heading level-1 lebih lanjut di listing (di bawah atas) adalah "OUR MISSION", "78%", "OUR HISTORY" dan "GET IN TOUCH".
- /blog: H1, level 1, SEEN: "404". Identik bentuknya dengan /pricing: panel oranye "404", "Oops! This wasn't supposed to happen! Click below to go back home." dan tombol kuning "Homepage". Tidak ada konten blog di atas; ini halaman 404.
- /contact: H1, level 1, SEEN: "CONTACT US". Panel atas ungu dengan "CONTACT US" dalam huruf putih besar. Fakta kunci di atas: email "hello@aldersystemsnine.example" (untuk pertanyaan umum) dan "hello@aldersystemsnine.example" (untuk Inggris). Di bawah atas, listing menampilkan "JOB OPPORTUNITIES" dan "WANT TO LEARN MORE?"; bagian bawah sebagian tertutup banner cookie.
- /careers: H1, level 1, SEEN: "404". Identik bentuknya dengan /pricing dan /blog: panel oranye "404", "Oops! This wasn't supposed to happen! Click below to go back home." dan tombol kuning "Homepage", dengan "GET IN TOUCH" dan "Check out our Jobs page for new opportunities!" di bawah. Tidak ada lowongan careers di atas; ini halaman 404.

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 1 di HTML mentah (GTM noscript, tersembunyi — lihat §12). Gambar: 8 `<img>` di HTML mentah.
- Gerakan: tidak ada gerakan atau animasi yang diamati di screenshot diam; satu-satunya perubahan adalah pemuatan gambar hero (pending/ungu polos → foto ter-load).
- Loading: gambar hero pending saat pertama dimuat (area ungu polos besar di bawah teks hero); ter-load penuh setelah Home/reload. Gambar hero About masih pending saat capture (strip hitam kosong di atas).

## §6 Warna dan tipografi (terukur dari terminal)
- Font: "Pangram Sans" (sans-serif, main) + "Hellix-Medium" / "Hellix-Regular" + "DM Sans" (Google Fonts, di-link di head).
- Warna token: ungu gelap #18083f (×52); kuning #fccc00 (×33); ungu #703eef (×32); oranye #f36b25 (×19); putih #fff.
- Elemen utama: `.cookie-consent { position:fixed; bottom:0; left:0; width:100%; background:rgba(255,255,255,.9); color:#18083f; padding:2rem 1rem 1rem; text-align:center; z-index:100; display:none }`; header TIDAK punya aturan position:fixed di CSS; breakpoint `@aldersystemsnine only screen and (min-width:48rem)` (×183), 60rem (×111), 75rem (×33).

## §7 Animasi — ringkasan
- Animasi terukur (CSS): fadeEffect 1s (.tab__tab, opacity 0→1); load .4s infinite linear; arrowOutRight .2s forwards + arrowInRight .2s .3s forwards (hover panah .more).
- Transisi: .3s; background .2s; opacity .1s; transform .1s; transform .1s linear; transform .2s; timing-function cubic-bezier(.34,1.56,.64,1) pada tombol mobile-nav.
- Keyframes: 4 (arrowInRight, arrowOutRight, fadeEffect, load).
- Easing tersering: ease (nilai default CSS); satu cubic-bezier(.34,1.56,.64,1).
- prefers-reduced-motion: TIDAK ADA (0 penyebutan di CSS).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Banner cookie fixed (.cookie-consent) | tidak berlaku (position:fixed, bottom:0, terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 2 | Header TIDAK fixed (teramati langsung) | tidak berlaku (header tidak fixed — teramati langsung, tidak ada aturan position di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 3 | Animasi fadeEffect 1s (.tab__tab) | 1 detik (animation:fadeEffect 1s, terverifikasi di CSS) | ease (nilai default CSS) | Terverifikasi |
| 4 | Animasi load .4s infinite linear | 0,4 detik (animation:load .4s infinite linear, terverifikasi di CSS) | linear | Terverifikasi |
| 5 | Animasi panah hover .2s/.3s (.more:hover .more__arrow) | 0,2 detik (delay 0,3 detik, terverifikasi di CSS) | ease (nilai default CSS) | Terverifikasi |
| 6 | Transisi tombol mobile-nav transform .2s | 0,2 detik (transition:transform .2s, transition-timing-function cubic-bezier(.34,1.56,.64,1), terverifikasi di CSS) | cubic-bezier(.34,1.56,.64,1) | Terverifikasi |
| 7 | Transisi umum .3s | 0,3 detik (transition:.3s, terverifikasi di CSS) | ease (nilai default CSS) | Terverifikasi |
| 8 | 0 `<video>` di listing dan di HTML mentah | tidak berlaku (0 video di listing dan 0 di HTML mentah, terverifikasi) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | 0 `<iframe>` di listing | tidak tercatat (hitungan iframe bukan elemen timing) | tidak tercatat | Belum terverifikasi |
| 10 | prefers-reduced-motion di CSS | TIDAK ADA (0 penyebutan di CSS) | tidak berlaku (tidak ada aturan motion terkurangi) | Terverifikasi |

§8A counts: V=9, B=1, X=0. Filled: 18/20.

## §9 Media
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 1 di HTML mentah (GTM noscript, tersembunyi — lihat §12). Gambar: 8 `<img>` di HTML mentah.
- Area kosong: area testimoni menampilkan ruang putih besar di sekitar kutipan pada satu langkah scroll, tetapi tidak ada error yang ditampilkan; gambar hero About masih pending saat capture.

## §10 Testimoni
- Kutipan testimoni terlihat saat scrolling, tetapi TIDAK ada nama/atribusi yang terbaca jelas dan TIDAK ada nama di listing; teks testimoni tidak dikutip dan tidak ada nama yang dibangun.

## §11 Harga
- Tidak ada produk berharga; tidak ada harga yang ditampilkan. Satu-satunya angka uang "$500 average cost per student" (By the Numbers, bukan harga beli).
- Literal "USD" mandiri ×0 di HTML mentah (satu kemunculan "SFUSD" di teks kartu — bukan token mandiri; lihat §12).

## §12 Perbedaan dan catatan
- Raw vs browser — H1: mentah ×4 ("What We Do", "By the numbers", "Latest News", "Get in touch" — judul seksi di HTML mentah memakai tag h1), listing ×0 H1 dan H2 untuk keempat judul seksi itu — LEVEL BERBEDA, teks sama; build mengikuti listing (H2), H1 mentah dicatat di sini menunggu Moy. Teks hero "IT ALL STARTS WITH LITERACY" tidak terdaftar sebagai heading di listing, jadi dibangun sebagai teks polos.
- Raw vs browser — iframe: mentah ×1 (GTM noscript, display:none, tersembunyi), listing ×0 — build mengikuti listing (0 iframe).
- Raw vs browser — "USD": satu kemunculan "SFUSD" (San Francisco Unified School District) di teks kartu di HTML mentah — substring, bukan token "USD" mandiri; tidak ada literal "USD" mandiri di teks teramati maupun di HTML mentah.
- Query string "?__geom=✪" ditambahkan situs pada setiap navigasi (URL akhir beranda https://aldersystemsnine.example) — parameter tracking, bukan bagian dari URL situs sendiri; build memakai URL tanpa query string.
- Halaman /about memiliki 5 H1 di listing (1 SEEN "OUR STORY" di atas + 4 listing-only di bawah atas) — semuanya dibangun, berbeda dari halaman lain yang masing-masing 1 H1.
