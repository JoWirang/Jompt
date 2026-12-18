# PROMPT FINAL — REPLIKA Solstice Stay

Bangun ulang website Solstice Stay (https://solsticestay.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/harga/tanggal. Jangan invent H1 atau section homepage — homepage aslinya tidak punya H1 dan tidak punya section di bawah hero. Jangan invent tarif kamar atau harga menu. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Jangan ubah model interaksi. Foto/gambar berhak cipta diganti placeholder yang paling mirip dan dicatat di laporan beda. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

# SPESIFIKASI REPLIKA — Solstice Stay

- URL: https://solsticestay.example
- Jenis situs: company profile / hotel + restoran (hotel butik/Solstice Stay plus restoran "Edwards Tavern" di Hillsdale, NY)
- Tanggal observasi: 26 Nov 2026
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Solstice Stay
- URL: https://solsticestay.example
- Jenis situs: company profile / hotel + restoran (hotel butik/Solstice Stay plus restoran "Edwards Tavern" di Hillsdale, NY, di kaki Catamount Mountain, dengan 14 kamar, kolam, dan barrel sauna — dari judul artikel di /press/)
- Tanggal observasi: 26 Nov 2026 — observasi visual live desktop oleh Agot sendiri via browser
- Judul halaman: "Solstice Stay | Solstice Stay"

## §2. PETA SITUS

Situs BANYAK HALAMAN: homepage + /our-story/ + /hours-and-menu/ + /room-descriptions/ + /amenities/ + /events-and-private-dining/ + /press/ + /jobs/ + /faq/ + /contact-us/; halaman 404 untuk /pricing/, /about/, /blog/, /contact/, /careers/.

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage | / | — |
| Our Story | /our-story/ | Sidebar "PROPERTY INFO" → "OUR STORY" |
| Hours & Menus | /hours-and-menu/ | Sidebar "EDWARDS TAVERN" → "HOURS & MENU" |
| Room Descriptions | /room-descriptions/ | Sidebar "THE Solstice Stay" → "ROOM DESCRIPTIONS" |
| Amenities | /amenities/ | Sidebar "THE Solstice Stay" → "AMENITIES" (tidak dibuka saat observasi) |
| Events and Private Dining | /events-and-private-dining/ | Sidebar "EVENTS AND PRIVATE DINING" (tidak dibuka saat observasi) |
| Press | /press/ | Sidebar "PRESS" |
| Jobs | /jobs/ | Sidebar "JOBS" |
| FAQ | /faq/ | Sidebar "FAQ" (tidak dibuka saat observasi; harga biaya tambahan di sini) |
| Contact Us | /contact-us/ | Sidebar "CONTACT US" |
| Our Location | /our-location/ | Sidebar "PROPERTY INFO" → "OUR LOCATION" (tidak dibuka saat observasi) |
| Overview / Book A Room | (eksternal Cloudbeds) | Sidebar "THE Solstice Stay" → "OVERVIEW" / "BOOK A ROOM" (tidak dibuka saat observasi) |
| Pricing | /pricing/ | 404 ("Page Not Found", "The page you were looking for was not found. You will be redirected to the homepage in 5 seconds...", tanpa tombol; otomatis kembali ke beranda setelah 5 detik); padanan live terdekat: /faq/ (biaya tambahan), /room-descriptions/ (tipe kamar, tanpa tarif), /hours-and-menu/ (menu dalam PDF) |
| About | /about/ | 404 yang sama; padanan live terdekat: /our-story/ |
| Blog | /blog/ | 404 yang sama; padanan live terdekat: /press/ |
| Contact | /contact/ | 404 yang sama; padanan live terdekat: /contact-us/ |
| Careers | /careers/ | 404 yang sama; padanan live terdekat: /jobs/ |

Catatan peta situs:

- Header berupa sidebar kiri, bukan header atas.
- "powered by BentoBox" di bagian bawah sidebar.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Krem | #F5F0E8 | Latar utama (latar krem kosong sesaat saat muat) |
| Putih | #FFFFFF | Latar konten |
| Hitam | #1A1A1A | Teks utama |
| Abu-abu | #6E6E6E | Teks sekunder |

## §4. TIPOGRAFI

- Font serif untuk judul halaman dalam (teramati).
- Font sans-serif untuk teks tubuh dan nav sidebar (teramati).
- Berat font persis tidak terverifikasi — perkiraan visual, bukan nilai stylesheet.

## §5. LAYOUT UMUM

- Sidebar kiri: "Solstice Stay", "37 Catamount Rd, Hillsdale, NY 12529", "PROPERTY INFO" ("OUR STORY", "OUR LOCATION"), "EDWARDS TAVERN" ("HOURS & MENU"), "THE Solstice Stay" ("OVERVIEW", "BOOK A ROOM", "ROOM DESCRIPTIONS", "AMENITIES"), "EVENTS AND PRIVATE DINING", "PRESS", "JOBS", "FAQ", "CONTACT US", "PRIVACY POLICY", Instagram, Email, "powered by BentoBox".
- Homepage: TIDAK ADA teks H1; TIDAK ADA section di bawah hero; hanya hero carousel 8 slide foto (rumah, kolam, kamar, area luar); tombol hero "Book a Table", "Book A Room".
- Footer: tidak ada footer terpisah; bagian bawah sidebar: "powered by BentoBox".

## §6. URUTAN SECTION PER HALAMAN

Homepage (https://solsticestay.example):

1. Sidebar kiri — lihat §5.
2. Hero — carousel 8 slide foto (rumah, kolam, kamar, area luar); tombol "Book a Table", "Book A Room"; 8 titik dan tombol jeda "||".
3. Tidak ada section lain — scroll/End tidak menampilkan section lain.

Our Story (/our-story/): H1 "Our Story"; subteks (ringkasan): hotel butik di wilayah Berkshire-Taconic, bekas mountain inn yang direstorasi, suasana rustic-modern. Formulir: tidak ada.

Hours & Menus (/hours-and-menu/): H1 "Hours & Menus"; subteks: "Edwards Tavern:" — "Dinner" — "Thursday - Sunday 4pm to 9pm." — "Brunch" — "Saturday & Sunday 11am to 3pm." — "Scroll down to find a PDF of our Menu below." Konten kunci: tab "Brunch Menu", "Dinner Menu", "Edward's Tavern: (518) 659-9003", "Download PDF", tombol "Reservations".

Room Descriptions (/room-descriptions/): tipe kamar, tanpa tarif (nama/isi tiap tipe tidak tercatat saat observasi).

Press (/press/): H1 "Press"; subteks: "We love to share our story. Please contact us with any interest."; "hello@solsticestay.example". Formulir: tidak ada.

Jobs (/jobs/): H1 "Work With Us"; subteks (ringkasan): ajakan bergabung dengan tim; gunakan formulir di bawah untuk melamar, kirim resume walau posisi tidak tercantum. Formulir: disebut ada di bawah teks, tetapi field-nya tidak terlihat/tidak ter-render saat diamati.

Contact Us (/contact-us/): H1 "Contact Us"; subteks (ringkasan): kirim pesan, hubungi via telepon "(518) 660-8338" atau email "hello@solsticestay.example". Formulir: "Name – Required", "Email – Required", "Phone Number – Required", "What are you getting in touch about? – Optional" ("General Inquiry", "Press Inquiry"), "Your Message – Required", tombol "Send".

FAQ (/faq/): biaya tambahan — "$30 per adult & $15 per child under the age of 12" (tamu tambahan per malam); "$500 cleaning fee" (merokok di kamar); "$50 per night/per pet" (pet-fee).

Halaman 404: "Page Not Found"; "The page you were looking for was not found. You will be redirected to the homepage in 5 seconds..."; tanpa tombol; otomatis kembali ke beranda setelah 5 detik (teramati).

## §7. PER SECTION

- Hero homepage: carousel 8 slide foto (rumah, kolam, kamar, area luar); tombol "Book a Table", "Book A Room"; 8 titik; tombol jeda "||"; slide berganti (mis. 1, 5, 6) dengan transisi fade.
- Our Story: H1 "Our Story"; hotel butik di wilayah Berkshire-Taconic, bekas mountain inn yang direstorasi, suasana rustic-modern.
- Hours & Menus: H1 "Hours & Menus"; "Edwards Tavern:"; "Dinner" — "Thursday - Sunday 4pm to 9pm."; "Brunch" — "Saturday & Sunday 11am to 3pm."; "Scroll down to find a PDF of our Menu below."; tab "Brunch Menu", "Dinner Menu"; "Edward's Tavern: (518) 659-9003"; "Download PDF"; tombol "Reservations".
- Room Descriptions: tipe kamar, tanpa tarif.
- Press: H1 "Press"; "We love to share our story. Please contact us with any interest."; "hello@solsticestay.example".
- Jobs: H1 "Work With Us"; ajakan bergabung dengan tim; formulir lamaran disebut ada tetapi field-nya tidak terlihat.
- Contact Us: H1 "Contact Us"; "(518) 660-8338"; "hello@solsticestay.example"; form "Name – Required", "Email – Required", "Phone Number – Required", "What are you getting in touch about? – Optional" ("General Inquiry", "Press Inquiry"), "Your Message – Required", "Send"; catatan "This site is protected by reCAPTCHA."
- FAQ: "$30 per adult & $15 per child under the age of 12"; "$500 cleaning fee"; "$50 per night/per pet".
- Harga: hanya biaya tambahan di /faq/ (lihat §6). Tidak ada paket/plan/tarif kamar atau harga menu dalam teks halaman yang dibuka. Harga menu hanya ada di PDF (tidak dibuka); tarif kamar hanya via pemesanan eksternal Cloudbeds (tidak dibuka).
- Loader: tidak ada loader/preloader yang terlihat saat muat awal maupun dua kali reload beranda. Yang terlihat hanya latar krem kosong sesaat lalu foto hero muncul dengan transisi fade. Durasi: tidak tercatat.
- Video: tidak ada. Tidak terlihat video, video tersemat, autoplay, pemutar video, atau durasi video di beranda maupun halaman yang dibuka.
- Cookie banner / pop-up / modal: tidak ada cookie banner, pop-up, atau modal yang terlihat; tidak ada yang diklik. Widget reservasi hanya tombol "Reservations" / "Reservations - Make a reservation" (tertutup, tidak dibuka). Ada tombol aksesibilitas "Explore your accessibility options" di kanan bawah (tidak diklik).

## §8. KOMPONEN & INTERAKSI

- Sidebar kiri sebagai navigasi utama; item nav halaman aktif ditandai garis bawah.
- Carousel hero beranda autoplay dengan 8 titik dan tombol jeda "||", slide berganti (mis. 1, 5, 6) dengan transisi fade.
- Panah "Scroll Down to Content" di halaman dalam.
- Form "Contact Us" (tidak diisi/dikirim).
- Halaman 404 otomatis kembali ke beranda setelah 5 detik.
- Tidak ada counter, typing, marquee, atau carousel lain.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Carousel hero autoplay 8 slide dengan transisi fade | Page load | Carousel hero autoplay dengan 8 titik dan tombol jeda "\|\|"; slide berganti (mis. 1, 5, 6) dengan transisi fade | interval 3000ms, transisi 2000ms (fade, Slick — settings JS di HTML mentah) | V |
| 2 | Scroll halaman | Scroll | Halaman scrolling; tidak ada section di bawah hero | tidak tercatat | V |
| 3 | Panah "Scroll Down to Content" di halaman dalam | Page load | Panah "Scroll Down to Content" terlihat di halaman dalam | tidak tercatat | V |
| 4 | Garis bawah pada item nav halaman aktif | Page load | Item nav halaman aktif ditandai garis bawah | tidak tercatat | V |
| 5 | Tombol jeda carousel hero "\|\|" | Klik | Tombol jeda tidak diklik/diuji | tidak tercatat | B |
| 6 | PDF menu ("Download PDF") | Klik | PDF menu tidak dibuka/diuji | tidak tercatat | B |
| 7 | Pemesanan eksternal "Book A Room" / "OVERVIEW" (Cloudbeds) | Klik | Pemesanan eksternal tidak dibuka/diuji | tidak tercatat | B |
| 8 | Reservasi "Book a Table" / Resy | Klik | Reservasi tidak dibuka/diuji | tidak tercatat | B |
| 9 | Tautan Instagram dan Email | Klik | Tautan tidak diklik/diuji | tidak tercatat | B |
| 10 | Halaman /amenities/ | Klik | Halaman tidak dibuka/diuji | tidak tercatat | B |
| 11 | Halaman /events-and-private-dining/ | Klik | Halaman tidak dibuka/diuji | tidak tercatat | B |
| 12 | Halaman /our-location/ | Klik | Halaman tidak dibuka/diuji | tidak tercatat | B |
| 13 | Halaman /privacy-policy/ | Klik | Halaman tidak dibuka/diuji | tidak tercatat | B |
| 14 | Field formulir /jobs/ | Page load | Formulir lamaran disebut ada tetapi field-nya tidak terlihat/tidak ter-render saat diamati | tidak tercatat | B |
| 15 | Opsi aksesibilitas "Explore your accessibility options" | Klik | Tombol tidak diklik/diuji | tidak tercatat | B |
| 16 | Harga di dalam PDF menu | Page load | Harga menu hanya ada di PDF (tidak dibuka) | tidak tercatat | B |
| 17 | Tarif kamar | Page load | Tarif kamar hanya via pemesanan eksternal Cloudbeds (tidak dibuka) | tidak tercatat | B |
| 18 | Pengiriman form "Contact Us" | Klik | Form tidak diisi/dikirim | tidak tercatat | B |
| 19 | Efek hover | Hover | Efek hover tidak terverifikasi | 200ms ease-in-out (transisi umum tautan/tombol, CSS) | B |
| 20 | Layout mobile | Resize | Layout tidak terverifikasi | tidak tercatat | B |
| 21 | H1 di homepage | Page load | TIDAK ADA teks H1 yang terlihat di homepage | tidak tercatat | X |
| 22 | Section di bawah hero homepage | Scroll | TIDAK ADA section lain di homepage; hanya hero carousel 8 slide foto | tidak tercatat | X |
| 23 | Footer terpisah | Page load | TIDAK ADA footer terpisah; bagian bawah sidebar hanya "powered by BentoBox" | tidak tercatat | X |
| 24 | Loader / preloader | Page load | TIDAK ADA loader/preloader yang terlihat; hanya latar krem kosong sesaat lalu foto hero muncul dengan transisi fade | 750ms linear (opacity, .revealable — fade-in hero saat load) | X |
| 25 | Video | Page load | TIDAK ADA video, video player, autoplay, atau durasi yang terlihat di beranda maupun halaman yang dibuka | tidak tercatat | X |
| 26 | Cookie banner | Page load | TIDAK ADA cookie banner yang terlihat | tidak tercatat | X |
| 27 | Pop-up | Page load | TIDAK ADA pop-up yang terlihat | tidak tercatat | X |
| 28 | Modal | Page load | TIDAK ADA modal yang terlihat | tidak tercatat | X |
| 29 | Counter animasi | Scroll | TIDAK ADA counter animasi yang terverifikasi | tidak tercatat | X |
| 30 | Marquee | Page load | TIDAK ADA marquee yang teramati | tidak tercatat | X |
| 31 | Efek typing | Page load | TIDAK ADA efek typing yang teramati | tidak tercatat | X |
| 32 | Carousel lain selain hero | Page load | TIDAK ADA carousel lain yang terverifikasi | tidak tercatat | X |

Documented: 4 movement(s). Not observed: 28 movement(s).

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://solsticestay.example — dicek terminal 27 Nov 2026, homepage 43.031 byte, CSS 2 file, total 308.149 karakter (main.scss BentoBox 205.932 + font-awesome 6.4.2 102.217).
- Font: "Beirut Display" (display), "Norman" (body), "Norman Mono" (mono). Tidak ada woff2 di HTML mentah.
- Warna token: latar krem #F3EBD0 (120×), #fff, header #222D21 ↔ #353B4C, aksen hijau #626536.
- Prompt box / elemen utama: hero gallery Slick (fade: true); H1 `<h1 class="sr-only">Homepage</h1>` — hanya screen-reader, tidak terlihat; sidebar nav kiri.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber (CSS/HTML) |
  |---|---|---|---|
  | Carousel hero (Slick, 8 slide) | interval 3000ms, transisi 2000ms | fade | settings JS di HTML mentah (galleries.autoplaySpeed = 3000, galleries.speed = 2000, fade: true) |
  | Fade-in hero saat load (.revealable) | 750ms | linear (opacity) | main.scss |
  | Hover tautan/tombol (umum) | 200ms | ease-in-out | main.scss (20×) |
  | Header — animasi warna latar (color-change-2x) | 5s | linear infinite alternate | main.scss |
  | Spinner font-awesome (fa-spin) | 1s | steps(8) infinite | font-awesome.css (library) |
- Layout & mobile: container .container-md max-width 790px; konten hero max-width 640px; breakpoint min-width 544/769/992/1200px; radius tersering 50% lalu 3px; `prefers-reduced-motion: reduce` ada (1 aturan).
- Yang BELUM TERAMATI: durasi panah "Scroll Down to Content" (tidak ada transisi spesifik di CSS); durasi tombol jeda carousel (tidak ada di CSS); ukuran font H1 (sr-only, tidak ada font-size di CSS); video tidak ada — 0 elemen `<video>` di HTML mentah (konsisten dengan observasi).

## §9. ALUR

- Melihat jam & menu: sidebar "EDWARDS TAVERN" → "HOURS & MENU" → /hours-and-menu/ → tab "Brunch Menu" / "Dinner Menu" → "Download PDF" (tidak dibuka).
- Menghubungi: sidebar "CONTACT US" → /contact-us/ → isi "Name", "Email", "Phone Number", "What are you getting in touch about?", "Your Message" → "Send" (tidak diisi).
- Melamar kerja: sidebar "JOBS" → /jobs/ → formulir lamaran (field tidak terlihat).
- Booking kamar: sidebar "THE Solstice Stay" → "BOOK A ROOM" → pemesanan eksternal Cloudbeds (tidak dibuka).
- Reservasi meja: "Book a Table" → Resy (tidak dibuka).

## §10. RESPONSIF

- Hanya diamati di desktop. Layout mobile/tablet tidak terverifikasi.

## §11. YANG TIDAK ADA

- Tidak ada H1 di homepage; tidak ada section di bawah hero homepage; tidak ada footer terpisah; tidak ada tarif kamar atau harga menu dalam teks halaman; tidak ada halaman pricing; tidak ada loader; tidak ada video; tidak ada cookie banner, pop-up, atau modal; tidak ada counter, marquee, typing, atau carousel lain.

## §12. YANG BELUM PASTI

- PDF menu ("Download PDF"), pemesanan eksternal "Book A Room" / "OVERVIEW" (Cloudbeds), reservasi "Book a Table" / Resy, tautan Instagram dan Email, halaman /amenities/, /events-and-private-dining/, /our-location/, /privacy-policy/, field formulir /jobs/, tombol jeda carousel, opsi aksesibilitas, serta harga di dalam PDF menu dan tarif kamar.
- CATATAN REPLIKA: homepage TIDAK punya H1 dan TIDAK punya section di bawah hero — replika apa adanya, jangan invent H1/section. Halaman 404 direplika dengan meta-refresh 5 detik ke homepage. Tarif kamar dan harga menu TIDAK teramati (PDF/Cloudbeds tidak dibuka) — jangan invent. Form /jobs/ field-nya tidak ter-render saat observasi — replika hanya menampilkan teks ajakan + catatan jujur bahwa field formulir tidak terverifikasi. Halaman /amenities/, /events-and-private-dining/, /our-location/, dan /privacy-policy/ tidak dibuka saat observasi — tautan sidebar-nya mengarah ke "#" dengan catatan di laporan beda. Nama/isi tiap tipe kamar di /room-descriptions/ tidak tercatat — halaman memakai placeholder jujur. Tombol jeda carousel "||" di replika menghentikan autoplay — perilaku ini tidak terverifikasi di situs asli.
