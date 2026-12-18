# Spesifikasi — Velora Prime (batch 244, #1219)

Situs: https://veloraprime.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## §1 Ringkasan
- Homepage dialihkan ke https://veloraprime.example (www ditambahkan) — judul "Velora Prime | Premier Hoops League Velora Prime Team".
- Banner cookie SEEN di setiap halaman, kanan bawah, fixed: "This website uses cookies", "See Policy", "Ok fine" (tombol merah), tidak pernah ditutup.
- Tidak ada modal, pop-up, dinding sign-in, atau pemeriksaan bot yang SEEN. Widget a bot-check service "Verifying..." / "Verification failed" / "Please wait while we verify your browser" LISTING-ONLY, tidak pernah SEEN di screenshot (tidak di SPOT/ABSENT).
- reCAPTCHA "I'm not a robot" SEEN hanya di halaman Contact, bagian dari formulir kontak, tidak memblokir, tidak diklik.
- Header fixed di atas (logo "Velora Prime" + "News Schedule Roster Store Sponsor Tickets" + tombol menu merah); banner cookie fixed kanan bawah.
- H1 beranda: "Velora Prime" (SEEN). Hero: gambar besar (pemain berbaju merah) dengan H1 di atasnya, thumbnail/dots carousel di bawah.
- Sub-copy diringkas: klub Premier Hoops League Velora Prime, tim pria + wanita, berbasis di Velora Prime, bagian sambutan, promosi tiket musim 2025-26.
- Judul bagian (SEEN): "LATEST NEWS", "LATEST RESULTS", "WELCOME TO Velora Prime", "Velora Prime WOMEN & MEN", "UPCOMING FIXTURES", "2025-26 Season Tickets"; heading footer H2 di listing — SEEN: "Join our mailing list", "Proudly sponsored by", "League Partners", "Follow the club".
- Berita (5 judul): "Velora Prime Dominate on the Road with Impressive Win Over Steelford Sharks"; "Velora Prime Suffer Narrow Defeat at Kingsport Lions"; "Velora Prime Men to Face Steelford Sharks in Midweek Fixture"; "Velora Prime's Dominant Victory Over Lestermoor Riders"; "Velora Prime to Host Kingsport Lions in High-Stakes Fixture".
- Pertandingan/hasil: "Velora Prime vs Kingsport Lions" (28 Nov 2026, 19:30, "The National Velora Prime Performance Centre"); "Velora Prime vs Tynemoor Eagles" (29 Nov 2026, 17:30); "Velora Prime vs Steelford Sharks" (02 Dec 2026, 19:30); "Velora Prime vs Highland Gladiators" (05 Dec 2026, 19:30).
- Tim: "Meet the Women's Team", "Meet the Men's Team". Tiket: "2025-26 Season Tickets" / "Our 2025/26 Season Tickets are on sale now!".
- Harga: TIDAK ADA. Testimoni: TIDAK ADA.
- Footer: tidak ada email/telepon/alamat pos; SEEN "Join our mailing list", "Proudly sponsored by", "League Partners", "Follow the club", "©" "2026", "Privacy Policy", "Safeguarding Policy", "Site by" "Northlight Works", tautan sosial bernama "Instagram Link", "TikTok link", "YouTube link", "Facebook link" (nama listing-only, tanpa handle); kolom formulir mailing list (First Name, Last Name, Date of Birth, Postcode, Email, Phone Number, Submit) listing-only, di bawah area footer yang terlihat.
- Jumlah video dan iframe dari listing halaman: 0 video, 0 iframe.
- /pricing, /blog: halaman 404 (H1 "Page Not Found" SEEN, halaman hitam). /about: H1 "Rep The City" SEEN + 1 iframe listing-only. /contact: H1 "Contact Us" SEEN + reCAPTCHA. /careers dialihkan ke /jobs (H1 "Careers" SEEN, "There are currently no openings at Velora Prime, please check back soon.").

## §2 Struktur halaman
- `index.html` — beranda (header fixed + hero H1 + carousel dots + LATEST NEWS + LATEST RESULTS + WELCOME + WOMEN & MEN + UPCOMING FIXTURES + Season Tickets + footer + banner cookie fixed).
- `pricing.html` — halaman 404 (H1 "Page Not Found" SEEN, halaman hitam, "Page not found" + "Return to the homepage" / "Go to homepage").
- `about.html` — halaman ABOUT (H1 "Rep The City" SEEN + "Who we are" + ringkasan + panel iframe listing-only).
- `blog.html` — halaman 404 (sama seperti /pricing, dengan logo kecil "VP" di atas heading).
- `contact.html` — halaman CONTACT (H1 "Contact Us" SEEN + "GET IN TOUCH" + formulir + reCAPTCHA + "Join our mailing list" / "Sign Up here").
- `careers.html` — halaman CAREERS (H1 "Careers" SEEN + "There are currently no openings at Velora Prime, please check back soon." + catatan redirect ke /jobs).
- `style.css` — gaya (font a geometric sans; header fixed; banner cookie fixed kanan bawah).
- `script.js` — catatan + tombol "Ok fine" banner cookie.

## §3 Homepage
- Atas seperti SEEN: header fixed (logo + nav + tombol menu merah), hero foto pemain berbaju merah dengan H1, dots carousel di bawah.
- H1 SEEN: "Velora Prime".
- Ringkasan: klub Premier Hoops League Velora Prime dengan tim pria dan wanita, berbasis di Velora Prime, dengan promosi tiket musim 2025-26.
- Heading dalam urutan halaman (SEEN): "LATEST NEWS" (level tidak dinyatakan di listing); "LATEST RESULTS"; "WELCOME TO Velora Prime"; "Velora Prime WOMEN & MEN"; "UPCOMING FIXTURES"; "2025-26 Season Tickets"; footer H2 "Join our mailing list", "Proudly sponsored by", "League Partners", "Follow the club".
- Berita: 5 judul (lihat §1). Pertandingan: 4 fixture (lihat §1). Tim: "Meet the Women's Team", "Meet the Men's Team". Tiket: "Our 2025/26 Season Tickets are on sale now!".
- Harga: TIDAK ADA. Testimoni: TIDAK ADA.
- Footer: tanpa email/telepon/alamat pos; "© 2026", "Privacy Policy", "Safeguarding Policy", "Site by Northlight Works"; tautan sosial bernama listing-only tanpa handle; kolom formulir mailing list listing-only.
- Area kosong: tidak ada area kosong besar yang dicatat; sponsor logo blank abu-abu (pending) di pemuatan pertama.

## §4 Sub-halaman
- /pricing: H1 "Page Not Found" (SEEN) di halaman hitam, "Page not found" + "Return to the homepage" / "Go to homepage"; 404, retry sama. Tidak ada harga.
- /about: H1 "Rep The City" (SEEN); "Who we are"; klub didirikan 2024; bermain di Premier Hoops League Velora Prime (the national league); bertanding di Continental Club Cup; "This is Velora Prime"; banner atas hitam/kosong (pending); 1 iframe listing-only ("Velora Prime...this is the place to be!"), tidak SEEN di atas.
- /blog: H1 "Page Not Found" (SEEN) di halaman hitam, sama; logo kecil "VP" SEEN di atas heading; 404, retry sama.
- /contact: H1 "Contact Us" (SEEN); "GET IN TOUCH"; kolom formulir "Your Name", "Email", "Number", "Message", "Submit"; "Join our mailing list" / "Sign Up here"; reCAPTCHA "I'm not a robot"; tidak ada email/telepon/alamat pos di atas.
- /careers: dialihkan ke https://veloraprime.example H1 "Careers" (SEEN); "There are currently no openings at Velora Prime, please check back soon."; tidak ada lowongan. (Screenshot Careers/Jobs di tab pertama berulang kali gagal dengan error browser; dibuka ulang di tab baru, atas SEEN dan terkonfirmasi; 4 gambar dilaporkan tidak tersedia di tab kedua.)

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 2 di HTML mentah. Iframe: 0 di listing; 0 di HTML mentah. Gambar: 51 `<img>` di HTML mentah.
- Gerakan: tidak ada perubahan slide/animasi yang diamati dengan jelas; carousel hero dengan thumbnail/dots ada, tidak ada gerakan yang disaksikan, tidak ada durasi.
- Loading: pemuatan pertama hero + thumbnail berita hitam/kosong (0 decoded, 7 pending); hero terlihat setelah Home/reload; logo sponsor berupa persegi abu-abu kosong, pending; pola yang sama berulang. Varian reload: atas/H1/URL/judul sama, banner cookie tetap kanan bawah; satu-satunya perbedaan foto hero terlihat setelah reload.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: a geometric sans.
- Warna token: tidak dicatat rinci (CSS site-builder minified) — build memakai tema terang dengan aksen merah untuk tombol menu dan tombol "Ok fine", sesuai deskripsi observasi.
- Elemen utama: .navbar position:fixed (header fixed terverifikasi di CSS); .cookie-notice position:fixed bottom-right (inset auto 2% 2% auto); .section.toplock position:fixed; .sticky top:84px.

## §7 Animasi — ringkasan
- Animasi terukur (CSS): spin .8s linear infinite; swiper-preloader-spin 1s infinite linear.
- Transisi: .2s transform/left/right/top, .3s opacity, all .2s/.3s/.4s, background-color .1s/color .1s, opacity .2s/.3s.
- Keyframes: spin, swiper-preloader-spin.
- Easing: ease ×4, ease-out ×2 (transisi tanpa easing → default ease).
- prefers-reduced-motion: TIDAK ADA (0 penyebutan di CSS).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Header tetap di atas (.navbar) | tidak berlaku (position:fixed, terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 2 | Banner cookie fixed kanan bawah (.cookie-notice) | tidak berlaku (position:fixed, inset auto 2% 2% auto, terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 3 | Carousel hero (slider library) | tidak tercatat (interval auto-advance tidak terukur; tidak ada perubahan slide yang teramati) | tidak tercatat | Belum terverifikasi |
| 4 | Putaran (spin) | 0,8 detik (spin .8s linear infinite, terverifikasi di CSS) | linear | Terverifikasi |
| 5 | Transisi umum | 0,3 detik (transition .3s opacity, tersering; all .2s/.3s/.4s, terverifikasi di CSS) | ease (default; transisi tanpa easing tertulis) | Terverifikasi |
| 6 | Seksi terkunci atas (.section.toplock) | tidak berlaku (position:fixed, terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 7 | 2 `<video>` di HTML mentah vs 0 di listing | tidak tercatat (atribut autoplay/loop tidak diekstrak; video mentah tidak terlihat di browser) | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<iframe>` di listing | tidak tercatat (hitungan iframe bukan elemen timing) | tidak tercatat | Belum terverifikasi |
| 9 | prefers-reduced-motion di CSS | TIDAK ADA (0 penyebutan di CSS) | tidak berlaku (tidak ada aturan motion terkurangi) | Terverifikasi |
| 10 | Tidak ada animasi lain yang teramati | tidak berlaku (tidak ada animasi lain yang teramati, terverifikasi) | tidak berlaku (tidak ada gerakan lain) | Terverifikasi |

§8A counts: V=7, B=3, X=0. Filled: 14/20.

## §9 Media
- Video: 0 di listing; 2 di HTML mentah. Iframe: 0 di listing; 0 di HTML mentah. Gambar: 51 `<img>` di HTML mentah.
- Area kosong: tidak ada area kosong besar yang dicatat.

## §10 Testimoni
- TIDAK ADA testimoni dan TIDAK ADA nama testimoni yang SEEN atau listing-only.

## §11 Harga
- TIDAK ADA harga yang SEEN atau listing-only.

## §12 Perbedaan dan catatan
- Raw vs browser — video: mentah 2 vs listing 0 — build memakai 0 video di listing (tidak ada pemutar video yang dibangun), menunggu Moy.
- Raw vs browser — H1: mentah ×1 ("Velora Prime") vs browser ×1 yang sama — build mengikuti browser.
- Raw vs browser — iframe: mentah 0 vs listing 1 (iframe "Velora Prime...this is the place to be!" di /about listing-only) — dibangun sebagai panel berlabel di /about, menunggu Moy.
- Raw vs browser — a bot-check service: TIDAK ADA string a bot-check service di HTML mentah; widget "Verifying..." / "Verification failed" listing-only, tidak pernah SEEN — tidak dimasukkan ke SPOT/ABSENT.
- Tidak ada literal "USD" di situs ini; tidak ada harga dengan simbol "$" di situs ini.
