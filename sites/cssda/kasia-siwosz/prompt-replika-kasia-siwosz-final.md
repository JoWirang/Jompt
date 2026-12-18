# PROMPT FINAL — REPLIKA Bramble Labs West

Bangun ulang website Bramble Labs West (https://bramblelabswest.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan perbaiki typo asli. Jangan ubah angka/harga/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Jangan ubah model interaksi. Foto/gambar berhak cipta diganti placeholder yang paling mirip dan dicatat di laporan beda. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf "USD" di build (tulis deskriptif bila perlu). Redirect https://bramblelabswest.example → https://bramblelabswest.example direplika dengan halaman redirect (meta-refresh) di mana berlaku. CATATAN: level heading tidak semuanya terkonfirmasi sebagai tag H1 — replika heading tampilan seperti yang terlihat.

# SPESIFIKASI REPLIKA — Bramble Labs West

- URL: https://bramblelabswest.example (redirect dari https://bramblelabswest.example)
- Jenis situs: praktik coaching kehidupan dan karier strategis solo (London, untuk "London's top 1%")
- Tanggal observasi: 26 Nov 2026
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Bramble Labs West
- URL: https://bramblelabswest.example (redirect dari https://bramblelabswest.example)
- Jenis situs: praktik coaching kehidupan dan karier strategis solo di London untuk "London's top 1%"
- Tanggal observasi: 26 Nov 2026
- Judul halaman: "Strategic Life Coach London | Bramble Labs West"

## §2. PETA SITUS

Situs BANYAK HALAMAN: homepage + /coaching + /about + /blog + /contacts live; halaman 404 untuk /pricing, /contact (tunggal), /careers.

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage | / | — |
| Coaching | /coaching | Link "Coaching" di header |
| About | /about | Link "About Me" di header |
| Blog | /blog | Link "Blog" di footer ("Quick links") |
| Contacts | /contacts | Link "Contact" di footer (target sebenarnya dari link "Contact") |
| Pricing | /pricing | Diketik langsung — 404 ("404", "SORRY", "The page you are looking for was not found.", tombol "Go back", "Home Page"); padanan live terdekat: /coaching ("No hourly rates.") dan /contacts |
| Contact (tunggal) | /contact | Diketik langsung — 404 (sama); padanan live terdekat: /contacts (jamak) |
| Careers | /careers | Diketik langsung — 404 (sama); tidak ada link careers/jobs di header atau footer; padanan live terdekat: /about dan /contacts ("collaborate") |

Catatan peta situs:

- Redirect: https://bramblelabswest.example → https://bramblelabswest.example
- Tidak ada sign-in di situs dan tidak ada yang dicoba.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Putih | #FFFFFF | Latar halaman, kartu cookie banner |
| Hitam | #111111 | Teks utama, tombol hamburger |
| Abu-abu | #6B7280 | Teks sekunder (berubah hitam saat scroll-reveal) |
| Abu-abu gelap | #2A2A2A | Foto jalan/taksi London pada loader |

## §4. TIPOGRAFI

- Font sans-serif untuk judul dan isi (teramati).
- Headline hero besar huruf kapital: "STOP PLAYING SMALL." dst.
- Berat font persis tidak terverifikasi — perkiraan visual, bukan nilai stylesheet.
- CATATAN: level heading (H1 vs heading tampilan) tidak semuanya dilabeli secara eksplisit di data halaman, jadi heading tampilan besar dilaporkan seperti yang ditampilkan, bukan sebagai tag H1 yang terkonfirmasi.

## §5. LAYOUT UMUM

- Header: kiri "Strategic Life & Career Coach", "FOR LONDON'S TOP 1%", tengah "Bramble Labs West", kanan "Coaching", "About Me", hamburger hitam melingkar.
- CTA persisten "Book your Consultation" (sticky).
- Footer dengan "Quick links", "Social media", "Address:".

## §6. URUTAN SECTION PER HALAMAN

Homepage (https://bramblelabswest.example):

1. Hero — "STOP PLAYING SMALL.", "THE TOP 1% KNOWS", "TIME IS THE REAL PRICE.", "Scroll to Explore".
2. (01) "Not Everyone Gets Here. You Did." — "This isn't for everyone — and that's exactly the point."
3. (02) "You are not broken. You are at a crossroads."
4. (03) "I don't fix people. I help them build."
5. Interlude tanpa nomor — "IN ORDER TO BE PART OF THE TOP 1% YOU NEED TO UNDERSTAND THE OTHER 99%"
6. (05) "The real work of coaching" — "This isn't therapy and it isn't hand-holding."; proses "01 Discovery Call", "02 Deep-Dive Session", "03 Tailored proposal within 24 hours".
7. (06) "Get shit Done."
8. (07) "WHAT PEOPLE SAY" — "Real feedback from real clients."; paginasi "1 / 8".
9. (08) "WHAT THE PRESS SAYS ABOUT Bramble Labs West" — "FORBES", "THE TIMES", "EVENING STANDARD", "TATLER", "BUSINESS INSIDER"; paginasi "1 / 6".
10. (09) "READ THE BLOG" — "Why 99% of High Achievers Stay Stuck", "What Does a Life Coach Do and Why Do I Need One?"
11. (10) "Begin the Conversation" — "It's about working in a way that's finally aligned with who you are now."; tombol "Begin the Conversation".
12. Strip berulang — "I work with top performers — founders, executives, and leaders who expect results, not excuses."
13. Footer — "Book a consultation - no pressure, just clarity.", "Book your Consultation", "WhatsApp", "Email me", baris consent plus "Terms, Privacy & Cookies", "Quick links:" ("Home", "About Me", "Coaching", "Testimonials", "Press / Media", "Blog", "Contact"), "Social media:" ("LinkedIn", "Instagram"), "Address:" — "67 Pall Mall, London", "Bramble Labs West", "(C) © 2025 - All registered", "WEBSITE BY THE MOSS", lalu "Strategic Life & Career Coach", "Bramble Labs West", "For London's top 1%".

Detail kontak yang terlihat: "67 Pall Mall, London", "hello@bramblelabswest.example" (link mailto), WhatsApp "https://bramblelabswest.example".

Coaching (/coaching): judul "What Is Coaching 1:1 Format & Outcomes | Bramble Labs West"; headline "This Isn't Support." / "THIS IS STRATEGY."; subtext "THIS ISN'T TRADITIONAL COACHING.", "It's coaching for high achievers, a strategic partnership for real change."; section "Ready for What's Next", "High Achievers Who Want More", "what is coaching", "My Method" ("Direct.", "Strategic.", "Human.", "Custom.", "Present."), "What Our Work Looks Like:", "Bespoke, not boxed", "Is This Right for You?", "You're Not Broken. You're Evolving.", FAQ "Coaching vs Mentoring", "What does a Life Coach do?", "What is a Life Coach?", "How much does a Life Coach cost?".

About (/about): judul "About Bramble Labs West From Athlete To Coach | Bramble Labs West"; heading tampilan "WHO THE HELL AM I?"; tag "LIFE COACH TO THE TOP 1%", "FORMER WTA PRO TENNIS PLAYER", "UC BERKELEY GRADUATE", "ENTREPRENEUR", "INVESTMENT BANKER", "VENTURE CAPITALIST"; section "Success That Feels Like a Cage", "WHEN DREAMS START SMALL", "FROM WALL STREET TO THE FREEZER FLOOR", "BETTING EVERYTHING ON MYSELF", "The Moment It Clicked", "I Don't Teach. I've Lived It.", "Let's Talk".

Blog (/blog): judul "Blog Coaching London | Bramble Labs West"; heading "THOUGHTS, STRATEGIES, AND STORIES.", "Welcome to My coaching Blog", "THE TRUTH THAT MOVES."; unggulan "What Is Personal Agency — And How to Reclaim It", "20 min to read May 7, 2026", plus "Leading with Confidence: How Women Executives Benefit from Coaching", "Coaching Trends 2025: What London Professionals Are Looking For Now".

Contacts (/contacts): judul "Contact Life Coach London | Bramble Labs West"; heading "Contacts"; subtext "Your confidence coach near you", "I Read Every Message Personally. No assistants. No automation.", "Don't Wait for the "Perfect Time""; form "Email Form" (field di §7).

## §7. PER SECTION

- Loader: Ya, di setiap halaman yang dibuka. Full-screen foto jalan/taksi London yang gelap dengan header yang samar terlihat, persentase besar di tengah yang menghitung naik (terlihat di 2%, 23%, 30%, 41%, 43%, 54%, 61%, 76%, 82%, 86%, 99%) dan "Loading ..." kanan bawah. Homepage di-reload dua kali dan loader muncul di load awal dan kedua reload. Durasi tidak tercatat (tanpa timing stopwatch; tiap load memakan beberapa detik).
- Cookie banner: ya, kartu putih kiri bawah, tidak diklik. Heading "This website uses cookies", body "We use cookies to enhance your browsing experience, analyze site traffic, and personalize content.", "By clicking "Accept All", you agree to our use of cookies and our Terms, Privacy & Cookies.", "You can manage your preferences or withdraw consent at any time by clicking Customize". Tombol: "Customize", "Accept" (label tombol adalah "Accept", meskipun body teksnya berbunyi "Accept All"), plus tutup "×". Tidak ada pop-up atau modal lain yang terlihat.
- Form Email Form (hanya di /contacts), field verbatim: "Your name*", "Your email*", "Phone number", "Message", tombol "Send request" (tampil disabled saat kosong). Tidak ada yang diketik atau dikirim. Homepage tidak menampilkan form, hanya link "Book your Consultation", "WhatsApp", dan "Email me".
- Halaman 404: "404", "SORRY", "The page you are looking for was not found."; tombol "Go back", "Home Page".
- Harga: tidak ada. Tidak ada £, $, €, harga, plan, atau jumlah yang terlihat di homepage, /coaching, /about, /blog, atau /contacts. Hanya bahasa uang non-numerik: "No hourly rates.", "TIME IS THE REAL PRICE.", dan FAQ yang tidak terjawab "How much does a Life Coach cost?". Angka non-uang yang terlihat: "10–15 clients at a time", "10 years in London", "More than 20 years of high-pressure decision-making".
- Video: tidak ada yang teramati. Tidak ada elemen video, player embedded, tombol play, autoplay, atau durasi yang terlihat di homepage, /about, /blog, /coaching, atau /contacts; hero dan visual lain adalah foto/gambar diam, dan pencarian teks "video" di homepage tidak mengembalikan apa pun.

## §8. KOMPONEN & INTERAKSI

- Loader persentase menghitung naik (setiap halaman).
- Scroll-reveal / fade-in teks dan section saat scroll (contoh: di /contacts baris "attention it deserves." tampil abu-abu lalu berubah hitam).
- Tombol "Book your Consultation" yang sticky.
- Kursor kustom titik hitam kecil.
- Paginasi testimoni/pers/blog ("1 / 8", "1 / 6", "1 / 3") — carousel tidak terverifikasi.
- Cookie banner (tidak diklik).
- Form "Email Form" di /contacts (tidak diketik/dikirim).
- Tidak ada video, efek typing, counter lain, pop-up/modal, marquee terkonfirmasi, atau auto-play carousel.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Loader persentase menghitung naik | Page load (setiap halaman) | Full-screen foto jalan/taksi London yang gelap, persentase besar di tengah menghitung naik (terlihat di 2%, 23%, 30%, 41%, 43%, 54%, 61%, 76%, 82%, 86%, 99%) dan "Loading ..." kanan bawah | tidak tercatat | V |
| 2 | Scroll-reveal / fade-in teks dan section saat scroll | Scroll | Teks dan section fade-in saat scroll (contoh: di /contacts baris "attention it deserves." tampil abu-abu lalu berubah hitam) | tidak tercatat | V |
| 3 | Tombol "Book your Consultation" sticky/persisten | Scroll | CTA "Book your Consultation" persisten | tidak tercatat | V |
| 4 | Kursor kustom titik hitam kecil | Mouse move | Kursor kustom titik hitam kecil terlihat di screenshot | tidak tercatat | V |
| 5 | Pergantian halaman dengan loader | Navigasi internal | Loader muncul di load awal dan kedua reload homepage | tidak tercatat | V |
| 6 | Carousel testimoni (paginasi "1 / 8") | Klik / otomatis | Paginasi "1 / 8" menyiratkan carousel, tapi tidak ada advance otomatis atau pergantian slide yang teramati | tidak tercatat | B |
| 7 | Carousel pers (paginasi "1 / 6") | Klik / otomatis | Paginasi "1 / 6" menyiratkan carousel, tapi tidak ada advance otomatis atau pergantian slide yang teramati | tidak tercatat | B |
| 8 | Carousel blog (paginasi "1 / 3") | Klik / otomatis | Paginasi "1 / 3" menyiratkan carousel, tapi tidak ada advance otomatis atau pergantian slide yang teramati | tidak tercatat | B |
| 9 | Strip berulang "I work with top performers…" | Otomatis | Strip berulang terlihat; mungkin marquee, tapi gerakannya tidak terkonfirmasi | tidak tercatat | B |
| 10 | Overlay menu hamburger | Klik hamburger | Overlay menu hamburger tidak dibuka/diuji | tidak tercatat | B |
| 11 | Submit form Email Form | Isi + klik "Send request" | Submit form tidak diuji ("Send request" tampil disabled saat kosong) | tidak tercatat | B |
| 12 | Link "Book your Consultation" | Klik | Destinasi/aksi link "Book your Consultation" tidak diklik/diuji | tidak tercatat | B |
| 13 | Link WhatsApp / "Email me" | Klik | Link WhatsApp / "Email me" tidak diklik/diuji | tidak tercatat | B |
| 14 | Durasi loader persis | Page load | Durasi loader tidak di-timing stopwatch (tiap load memakan beberapa detik) | tidak tercatat | B |
| 15 | Tombol "Customize" / "Accept" cookie | Klik | Cookie banner tidak diklik/diuji | tidak tercatat | B |
| 16 | FAQ (expand/collapse) | Klik | FAQ "Coaching vs Mentoring" dll tidak dibuka/diuji | tidak tercatat | B |
| 17 | Layout mobile/responsif | Resize | Layout mobile/responsif tidak terverifikasi | tidak tercatat | B |
| 18 | Video | Page load | TIDAK ADA video — hero dan visual lain adalah foto/gambar diam; pencarian teks "video" di homepage tidak mengembalikan apa pun | tidak tercatat | X |
| 19 | Efek typing | Page load | TIDAK ADA efek typing yang teramati | tidak tercatat | X |
| 20 | Counter animasi selain loader | Scroll | TIDAK ADA animasi counter lain yang teramati | tidak tercatat | X |
| 21 | Pop-up / modal | Page load | TIDAK ADA pop-up atau modal lain yang terlihat | tidak tercatat | X |
| 22 | Marquee terkonfirmasi | Otomatis | TIDAK ADA marquee yang terkonfirmasi gerakannya | tidak tercatat | X |
| 23 | Auto-play carousel | Otomatis | TIDAK ADA advance otomatis carousel yang teramati | tidak tercatat | X |

Documented: 5 movement(s). Not observed: 18 movement(s).

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://bramblelabswest.example — dicek terminal 27 Nov 2026, homepage 85.875 byte, CSS 3 file, total 178.052 karakter (+ 8 blok `<style>` inline, 4.285 karakter).
- Font: Playfair Display (display) + Satoshi (body); tidak ada woff2 di HTML mentah.
- Warna token: #fff, #000, #ccc, #333, #222, #ddd, #fafafa.
- Prompt box / elemen utama: tidak ada; H1 `<h1 class="hidden">Life Coach in Central London for High Performers</h1>` (hidden).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Gambar fullsize (`.fullsize-img`, transform) | 0.3s | — | CSS |
  | Dot nav (`.nav-link_dot` / `.bullet-item_dot`, opacity) | 0.3s | — | CSS |
  | Tautan umum | 0.3s | — | CSS |
  | Checkbox cookie (color) | 0.15s | cubic-bezier(.25,.46,.45,.94) | CSS |
  | Tombol checkbox cookie (background-color) | 0.2s | cubic-bezier(.25,.46,.45,.94) | CSS |
  | Spinner preloader Swiper (`swiper-preloader-spin`) | 1s, infinite | linear | CSS (library Swiper) |
  | Carousel Swiper (`.swiper-wrapper`) | durasi diatur JS (speed); hanya `transition-property: transform` di CSS | — | CSS |
- Layout & mobile: breakpoint max-width 991/767/479/478px, min-width 1920px; radius 50% (1×); tidak ada `prefers-reduced-motion`.
- Yang BELUM TERAMATI: durasi loader persentase (JS/Webflow interaction, tidak ada di CSS); durasi scroll-reveal (JS); durasi carousel testimoni/pers/blog (Swiper, speed diatur JS); durasi marquee strip (tidak ada di CSS); durasi kursor kustom (JS); durasi FAQ.


## §9. ALUR

- Booking konsultasi: klik "Book your Consultation" (tidak diklik/diuji) atau kunjungi /contacts/ → isi "Email Form" (tidak diuji) → klik "Send request".
- Membaca coaching: "Coaching" → /coaching/ → baca FAQ (tidak dibuka).
- Membaca blog: "READ THE BLOG" → /blog/ → klik artikel (tidak dibuka).

## §10. RESPONSIF

- Hanya diamati di desktop. Layout mobile/tablet tidak terverifikasi.

## §11. YANG TIDAK ADA

- Tidak ada halaman pricing, contact (tunggal), atau careers live (semua 404); tidak ada harga, plan, atau simbol mata uang; tidak ada video; tidak ada pop-up/modal lain; tidak ada marquee terkonfirmasi, efek typing, counter lain, atau auto-play carousel.

## §12. YANG BELUM PASTI

- Carousel testimoni ("1 / 8"), pers ("1 / 6"), blog ("1 / 3") — advance otomatis/pergantian slide tidak teramati; apakah strip berulang "I work with top performers…" bergerak (marquee); overlay menu hamburger (tidak dibuka); submit form "Email Form"; destinasi/aksi link "Book your Consultation", WhatsApp, dan "Email me"; durasi loader persis; perilaku tombol "Customize" / "Accept" cookie; FAQ (expand/collapse); layout mobile/responsif.
- Level heading (H1 vs heading tampilan) tidak semuanya dilabeli secara eksplisit di data halaman — heading tampilan besar direplika seperti yang ditampilkan, bukan sebagai tag H1 yang terkonfirmasi.
