# Prompt Final — Alder Systems Nine (batch 249, #1242)

Situs: https://aldersystemsnine.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## Ringkasan
- Homepage: https://aldersystemsnine.example — judul "Chapter One US | It all starts with literacy". Tidak ada redirect ke path berbeda; setiap navigasi mendapatkan query string "?__geom=✪" (build tanpa query string).
- Banner cookie fixed di bawah viewport di beranda dan setiap sub-halaman: "This website uses cookies to ensure you get the best experience on our website." + toggle "Necessary", "Statistics", "Marketing" (semua tercentang) + tombol "Allow all", "Allow selection", "Deny all"; tidak ditutup; menutupi footer bawah.
- Tidak ada modal, pop-up, sign-in wall, bot check, atau CAPTCHA. Tombol "Login" dan "Register" terlihat, tidak dipakai.
- Hanya banner cookie yang fixed; header menghilang setelah scroll pertama dan tidak muncul lagi. Home dan reload bekerja; tidak ada varian setelah reload kecuali foto hero yang pending menjadi ter-load penuh.
- H1: TIDAK ADA di listing beranda. Teks hero "IT ALL STARTS WITH LITERACY" SEEN tetapi tidak terdaftar sebagai heading — dibangun sebagai teks polos.
- Heading beranda: H4 "At Chapter One, we transform children’s futures with 1:1 reading support at the time they need it most."; H3 "Learning to read opens up a world of possibilities."; H2 "WHAT WE DO"; H3 "High Impact Tutoring", "Online Reading Volunteers", "Global Free Library"; H2 "BY THE NUMBERS"; H3 "A scalable, sustainable program...that works!"; H2 "LATEST NEWS"; H3 "Doubling growth in San Francisco" + H3 listing-only "One of the Largest Randomized Control Trials of High Impact Tutoring for Beginning Reading"; H2 "GET IN TOUCH"; H5 "Have a question? Our dedicated team is here to help."
- Sub-copy (diringkas): dukungan membaca 1:1; tiga layanan; angka dampak; berita San Francisco + uji kontrol acak besar; kontak mengundang pertanyaan.
- Layanan: "High Impact Tutoring", "Online Reading Volunteers", "Global Free Library"; tanpa harga. Angka uang satu-satunya "$500 average cost per student" (bukan harga beli). Angka lain: "6 years helping schools", "13,100+ students served", "100,000+ volunteers trained", "1 million books read", "78% of students reading at grade level by the end of Year 2". Tanggal berita: "Apr 18, 2025", "Jan 31, 2025".
- Testimoni: kutipan terlihat tetapi TIDAK ada nama — teks tidak dikutip, tidak ada nama yang dibangun.
- Footer: "Follow us:", "© Chapter One 2026", "Website by: Nice and Serious", "Chat provider: LiveChat", "Customer service: HelpDesk", tautan Jobs, Contact Us, Donate, Global Free Library, Latest News, Privacy Policy, Terms of Service; tidak ada alamat pos, telepon, atau email; bawah sebagian tertutup banner cookie.
- Video/iframe listing: 0 video, 0 iframe. Hero foto diam. Gambar hero pending saat pertama dimuat (area ungu polos besar), ter-load penuh setelah Home/reload.
- /pricing /blog /careers: halaman 404 (H1 "404" SEEN + "Oops! This wasn't supposed to happen! Click below to go back home." + tombol "Homepage"). /about: H1 "OUR STORY" SEEN + 4 H1 listing-only ("OUR MISSION", "78%", "OUR HISTORY", "GET IN TOUCH"). /contact: H1 "CONTACT US" SEEN + hello@aldersystemsnine.example + hello@aldersystemsnine.example.

## Struktur halaman
- `index.html` — beranda (header putih + hero oranye "IT ALL STARTS WITH LITERACY" teks polos + foto hero + intro + WHAT WE DO + BY THE NUMBERS + LATEST NEWS + testimoni tanpa nama + GET IN TOUCH + footer + banner cookie fixed; 0 video, 0 iframe).
- `pricing.html` — halaman 404 (H1 "404" SEEN + "Oops! This wasn't supposed to happen! Click below to go back home." + tombol "Homepage" + "GET IN TOUCH").
- `about.html` — halaman About (H1 "OUR STORY" SEEN + ringkasan + 4 H1 listing-only di bawah atas: "OUR MISSION", "78%", "OUR HISTORY", "GET IN TOUCH").
- `blog.html` — halaman 404, identik dengan /pricing (H1 "404" SEEN).
- `contact.html` — halaman Contact (H1 "CONTACT US" SEEN + hello@aldersystemsnine.example + hello@aldersystemsnine.example + "JOB OPPORTUNITIES" + "WANT TO LEARN MORE?").
- `careers.html` — halaman 404, identik dengan /pricing (H1 "404" SEEN) + "Check out our Jobs page for new opportunities!".
- `style.css` — gaya (hero oranye; banner cookie fixed; panel catatan).
- `script.js` — catatan.

## Homepage
- Header putih (logo "Chapter One" + sunburst kuning, nav About Us / What We Do / Our Partners / Impact / Jobs / Contact / Donate, "Register" + "Login", pemilih "US" kuning) + hero oranye ("IT ALL STARTS WITH LITERACY" teks polos + "Make a Donation" + foto anak membaca) + band ungu + intro (H4 + H3) + WHAT WE DO (3 layanan) + BY THE NUMBERS (6 angka) + LATEST NEWS (2 berita) + testimoni tanpa nama (panel catatan saja) + GET IN TOUCH (H2 + H5) + footer + banner cookie fixed.
- Tidak ada produk berharga, nama testimoni, atau detail kontak. 0 video, 0 iframe.

## Sub-halaman
- /pricing, /blog, /careers: masing-masing halaman 404 (H1 "404" SEEN + "Oops! This wasn't supposed to happen! Click below to go back home." + tombol kuning "Homepage" + "GET IN TOUCH"; /careers menambah "Check out our Jobs page for new opportunities!"). Tidak ada konten pricing/blog/careers.
- /about: H1 "OUR STORY" SEEN (hero atas strip hitam kosong, gambar pending 1904×430, di atas panel ungu) + ringkasan badan amal pendidikan global (didirikan 2015, turunan badan amal Inggris, AS/Inggris/Kanada) + H1 listing-only "OUR MISSION", "78%", "OUR HISTORY", "GET IN TOUCH".
- /contact: H1 "CONTACT US" SEEN (panel ungu) + hello@aldersystemsnine.example (umum) + hello@aldersystemsnine.example (Inggris) + "JOB OPPORTUNITIES" + "WANT TO LEARN MORE?".

## Media dan animasi — ringkasan
- Video: 0 di listing; 0 mentah. Iframe: 0 di listing; 1 mentah (GTM noscript, tersembunyi). Gambar: 8 `<img>` mentah.
- Gerakan: tidak ada yang diamati di screenshot diam; satu-satunya perubahan adalah pemuatan gambar hero.
- Loading: gambar hero pending saat pertama dimuat; ter-load penuh setelah Home/reload. Gambar hero About masih pending saat capture.

## Warna dan tipografi (terukur dari terminal)
- Font: "Pangram Sans" (sans-serif, main) + "Hellix-Medium" / "Hellix-Regular" + "DM Sans" (Google Fonts).
- Warna: ungu gelap #18083f; kuning #fccc00; ungu #703eef; oranye #f36b25; putih #fff.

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

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://aldersystemsnine.example — dicek terminal 29 Nov 2026, homepage 79.996 byte, CSS 1 file (94.180 karakter; main-0d883212a8.min.css 94.179 byte) + 2 blok inline `<style>` 136 karakter.
- Font: "Pangram Sans" + "Hellix-Medium"/"Hellix-Regular"; "DM Sans" (Google Fonts, css2?family=DM+Sans).
- Warna token: ungu gelap #18083f (×52); kuning #fccc00 (×33); ungu #703eef (×32); oranye #f36b25 (×19); putih #fff.
- Elemen utama: `.cookie-consent { position:fixed; bottom:0; left:0; width:100%; background:rgba(255,255,255,.9); color:#18083f; padding:2rem 1rem 1rem; text-align:center; z-index:100; display:none }`; header TIDAK punya aturan position:fixed di CSS; breakpoint `@aldersystemsnine only screen and (min-width:48rem)` (×183), 60rem (×111), 75rem (×33); H1 mentah ×4 ("What We Do", "By the numbers", "Latest News", "Get in touch"); video mentah 0; iframe mentah 1 (GTM noscript, tersembunyi); img mentah 8; literal "USD" mandiri ×0 ("SFUSD" di teks kartu bukan token mandiri).
- Durasi & easing: fadeEffect 1s; load .4s infinite linear; arrowOutRight .2s forwards + arrowInRight .2s .3s forwards (hover); transisi .3s, background .2s, opacity .1s, transform .1s/.2s; timing-function cubic-bezier(.34,1.56,.64,1) (tombol mobile-nav); keyframes 4 (arrowInRight, arrowOutRight, fadeEffect, load).
- Yang BELUM TERAMATI: durasi animasi lain yang tidak ada di CSS yang diambil; tidak ada prefers-reduced-motion di CSS; level heading hero tidak dapat diverifikasi dari listing.
