# Spesifikasi — Civic Academy Co (batch 241, #1204)

Situs: https://civicacademyco.example (redirect ke https://civicacademyco.example). Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## §1 Ringkasan
- Beranda: https://civicacademyco.example (www ditambahkan, trailing slash) — "Private Civic Academy Co in Civic Academy Co | PreK-12 | Civic Academy Co - CACO".
- Banner cookie "We value your privacy" fixed kiri bawah, muncul setelah scroll pertama, muncul lagi setelah reload dan di halaman 404; tidak pernah ditutup.
- Header biru gelap fixed/sticky; tab vertikal tepi kanan "ASK / APPLY / TOUR" fixed (homepage saja).
- H1 SEEN (huruf kecil di kanan atas hero): "TOP PRIVATE PRE K–12 Civic Academy Co DAY Civic Academy Co IN Civic Academy Co". Headline besar "FOCUSED ON EXCELLENCE, FUELED BY PURPOSE" SEEN (bukan H1).
- Hero biru gelap kosong pada pemuatan pertama dan setelah reload; foto udara kampus hanya terlihat setelah Home ditekan; tombol "Play video".
- TIDAK ADA HARGA di mana pun (tidak ada harga, biaya, atau angka tuition).
- Nama testimoni saja (teks testimoni tidak dikutip): Mira & Jonah Linden SEEN, Pavel Pernell SEEN, Kara Holm '04 SEEN sebagian, Jess Marlowe listing-only.
- Footer: "100 Example Street, Civic Academy Co, EX 00001"; "555.010.0200"; "555.010.0370"; "Copyright 2026 ©. All Rights Reserved."; "Web Design by Studio Example".
- 1 video + 1 iframe ("CACO Campus Map") di listing homepage penuh.

## §2 Struktur halaman
- `index.html` — beranda (header sticky + tab kanan + hero + video latar + GET THE LATEST UPDATES + THE Civic Academy Co DAY WAY + A STANDARD OF ACADEMIC EXCELLENCE + AN EDUCATION DESIGNED TO GROW WITH YOUR CHILD + THE CACO EXPERIENCE, SHARED + GIVE YOUR CHILD AN EDUCATION WITH PURPOSE + YOUR QUESTIONS ABOUT CACO, ANSWERED + footer + banner cookie). H1 "TOP PRIVATE PRE K–12 Civic Academy Co DAY Civic Academy Co IN Civic Academy Co".
- `pricing.html` — halaman 404 (H1 "NOTHING TO SEE HERE" + "ERROR 404" + header + footer + banner cookie).
- `about.html` — halaman about (H1 "EDUCATION IS THE WORK OF SHAPING THE FUTURE" + foto siswa menyolder + ringkasan + header + footer).
- `blog.html` — halaman 404 (sama seperti /pricing).
- `contact.html` — halaman kontak (H1 "CONTACT CACO" + H2 "Civic Academy Co" + jam buka + telepon/fax + alamat "100 Example Steet" (sic) + peta + header + footer).
- `careers.html` — halaman careers (H1 "WHERE EXCEPTIONAL EDUCATORS GROW, LEAD, AND BELONG" + ringkasan + tombol + statistik listing-only + header + footer).
- `style.css` — gaya (navy #00003c + biru #1600ff + merah #e10600; a geometric display sans + sans-serif sistem; token terukur dari terminal).
- `script.js` — catatan + header sticky + banner cookie tidak ditutup.

## §3 Homepage
- Atas (SEEN): hero biru gelap dengan logo CACO kiri atas; navigasi "Why CACO?", "Enrollment", "Academics", "Athletics", "Arts", "Community", "Giving", "Quicklinks", ikon search dan akun, tombol merah "INQUIRE", dan tab tepi kanan "ASK / APPLY / TOUR". Headline besar "FOCUSED ON EXCELLENCE, FUELED BY PURPOSE" SEEN, dengan tombol "INQUIRE NOW" dan "PLAN A VISIT" serta tombol "Play video" kanan bawah. Latar hero biru gelap dan kosong pada pemuatan pertama dan lagi setelah reload — tidak ada gambar kampus atau video yang terlihat diputar; setelah Home ditekan, hero justru menampilkan foto udara kampus.
- H1, teks persis, SEEN (huruf kecil di kanan atas hero): "TOP PRIVATE PRE K–12 Civic Academy Co DAY Civic Academy Co IN Civic Academy Co".
- Sub-copy hero (diringkas): CACO sebagai sekolah PreK–12 tempat siswa tumbuh lewat pembelajaran yang lebih dalam, menemukan kekuatan mereka, dan menentukan jalan mereka sendiri menuju sukses.
- Heading dalam urutan halaman: H1 "TOP PRIVATE PRE K–12 Civic Academy Co DAY Civic Academy Co IN Civic Academy Co" — SEEN. H2 "GET THE LATEST UPDATES" — SEEN. H3 judul berita "Walking Together, Building Bridges: The Civic Academy Co – PACE Center Partnership", "Making a Difference, One Day at a Time: CACO Students Lead for a Cause", "The Civic Academy Co Day Way Forward: Where Purpose, Community, and Possibility Meet", "Breaking Ground on What's Next: CACO Begins Transformation of the Upper Civic Academy Co's Arts and Science Wings", "More Than a Room Full of Books: Our Libraries Spark Curiosity and Fuel Discovery", "CACO Welcomes a New Chapter of the Cum Laude Society" — semuanya SEEN (terakhir sebagian di tepi kanan). Label bagian teks biasa SEEN: "JOIN OUR EVENTS", "FOLLOW US ON INSTAGRAM", "UPCOMING EVENTS", "GET ACCESS TO THE FUTURE…". H2 "THE Civic Academy Co DAY WAY" — SEEN; H3 "ATHLETICS", "STEM & INNOVATION", "WRITING & EXPRESSION", "ARTS & CREATIVITY", "LEADERSHIP & VOICE" — SEEN. H2 "A STANDARD OF ACADEMIC EXCELLENCE" — SEEN. H2 "AN EDUCATION DESIGNED TO GROW WITH YOUR CHILD" — SEEN; H3 "BIG BEGINNINGS. JOYFUL LEARNING." — SEEN (heading divisi akademik lain ada di listing). H2 "THE CACO EXPERIENCE, SHARED" — SEEN. H2 "GIVE YOUR CHILD AN EDUCATION WITH PURPOSE" — SEEN. H2 "YOUR QUESTIONS ABOUT CACO, ANSWERED" — SEEN; pertanyaan FAQ H3-nya — dua pertama SEEN ("Where is Civic Academy Co located in Civic Academy Co?", "Why is Civic Academy Co considered a top private Civic Academy Co in Civic Academy Co?"), enam sisanya listing-only.
- Layanan/divisi unggulan SEEN: "Athletics", "STEM & Innovation", "Writing & Expression", "Arts & Creativity", "Leadership & Voice"; divisi akademik di listing: "Early Childhood", "Lower Civic Academy Co", "Middle Civic Academy Co", "Upper Civic Academy Co", "Online Program". Sekolah tidak menawarkan produk dan TIDAK ADA HARGA yang terlihat di mana pun di homepage.
- Footer (string persis, SEEN): "100 Example Street, Civic Academy Co, EX 00001"; "555.010.0200"; "555.010.0370"; "Copyright 2026 ©. All Rights Reserved."; "Privacy Policy", "Contact", "News"; "TAKE ACTION..." dengan "Apply", "Tour", "Inquire"; "Web Design by Studio Example".

## §4 Sub-halaman
- /pricing (404): H1 "NOTHING TO SEE HERE" — SEEN; "ERROR 404" — SEEN. Salinan atas diringkas: halaman telah dipindah atau dihapus, dengan tawaran kembali ke home/pencarian. Tidak ada konten pricing, tidak ada harga. Judul: "Page not found - CACO".
- /about: H1 "EDUCATION IS THE WORK OF SHAPING THE FUTURE" — SEEN, di atas foto siswa sedang menyolder. Salinan atas, listing-only, diringkas: sekolah menyajikan dirinya sebagai sekolah independen tertua di the southern coast, didirikan 1938, melayani 1.250+ siswa Pre-Kindergarten sampai Grade 12, dengan bar navigasi bagian "About / Connect / Our Strategic Plan / Exceptional Educators / Our Campus / Contact Us". Judul: "About Civic Academy Co | Civic Academy Co - CACO".
- /blog (404): H1 "NOTHING TO SEE HERE" — SEEN; "ERROR 404" — SEEN. Salinan atas diringkas seperti /pricing. Tidak ada konten blog. Judul: "Page not found - CACO".
- /contact (redirect ke /contact-us/): H1 "CONTACT CACO" — SEEN; H2 "Civic Academy Co" — SEEN. Fakta kunci di atas, SEEN: "Opening Hours Monday to Friday, 8:30 am – 6 pm"; "Phone 555.010.0200"; "Fax 555.010.0370"; alamat seperti ditampilkan di screenshot "100 Example Steet, Civic Academy Co, EX 00001" [dieja "Steet" di halaman ini; footer mengeja "Street"]; peta ditampilkan di bawah. Judul: "Contact Civic Academy Co | Civic Academy Co - CACO".
- /careers: H1 "WHERE EXCEPTIONAL EDUCATORS GROW, LEAD, AND BELONG" — SEEN. Salinan atas, SEEN, diringkas: setiap peran mendukung misi memberdayakan setiap siswa, setiap hari, di mana saja, dalam komunitas PK3–12; tombol "See Job Opportunities" dan "Meet HR Team" SEEN. Fakta kunci di bawah atas di listing (tidak terlihat di atas): 475 karyawan, 30+ negara terwakili, 85 karyawan dengan 10+ tahun di CACO, 60% fakultas bergelar lanjutan. Judul: "Private Civic Academy Co Careers in Civic Academy Co | Careers - CACO".

## §5 Media dan animasi — ringkasan
- Video: 1 di listing ("Unable to play media.", disabled); 6 di HTML mentah (1 video latar hero muted autoplay loop + 5 video kartu play-on-hover). Iframe: 1 di listing ("CACO Campus Map"); 1 di HTML mentah (GTM saja). Gambar: 149 `<img>` di HTML mentah.
- Animasi teramati: tidak ada gerakan berwaktu yang diukur. Yang berubah antar tampilan diam adalah: hero berubah dari gelap/kosong menjadi foto udara kampus setelah Home; area gambar "Upcoming Events" dan area gambar kartu "Civic Academy Co Day Way" berubah dari abu-abu/putih kosong menjadi foto saat gambar selesai dimuat; dan listing memuat kontrol "Pause marquee", mengindikasikan marquee, tetapi gerakannya tidak diukur waktunya.
- Kegagalan: hero gelap/kosong pada pemuatan pertama dan setelah reload; area gambar "Upcoming Events" gradien abu-abu kosong dengan 3 gambar pending; area gambar kartu "Civic Academy Co Day Way" putih kosong dengan gambar pending; 1–2 gambar pending juga dilaporkan dekat FAQ/footer. Pemeriksaan gambar melaporkan 0 gambar tidak tersedia di setiap tampilan, dan video di listing berbunyi "Unable to play media."
- Varian setelah reload: URL dan judul sama, kembali ke atas, hero gelap/kosong lagi (bukan foto udara yang terlihat setelah Home), banner cookie muncul lagi, selebihnya atas yang sama.

## §6 Warna dan tipografi (terukur dari terminal)
- Warna token: navy #00003c (primary-color3), biru #1600ff (primary-color2), merah #e10600 (secondary-color2), merah gelap #9a0009, abu #535557 (primary-color1), #fff, #000.
- Font: "a geometric display sans" (header) + system-ui, -apple-system, "Segoe UI", system sans (body).

## §7 Animasi — ringkasan
- Keyframes di CSS (21): appear, closeDialog, counter-pulse, drawline, dst-marquee-left, dst-scroll-down-line-segment, fade-appear, fade-left, fade-scale, fade-translate, fade-translate-reverse, fade-translate-vertical, grid-appear, openDialog, overlay-appear, sk-bounce, slide-appear, timeline-runner-dot, timeline-runner-line, timeline-runner-move.
- Durasi terukur: transisi --dst--transition .3s (tersering); .2s; .25s; .5s; marquee dst-marquee-left var(--dst--backtitle-marquee-duration): 20s linear infinite; sk-bounce 2s ease-in-out infinite; appear 1s linear both; counter-pulse .3s ease-out; openDialog/closeDialog .5s forwards; overlay-appear .5s cubic-bezier(.25,.46,.45,.94); dst-scroll-down-line-segment 1.8s linear infinite reverse.
- prefers-reduced-motion: ADA (9 penyebutan di CSS; @civicacademyco (prefers-reduced-motion:reduce) 8×).
- Header: `.site-header{position:sticky;top:0;z-index:99}` + `transition:transform var(--dst--transition), background-color var(--dst--transition)`; tinggi header 80px desktop / 60px mobile; H1 text-transform uppercase (--dst--h1-tt:uppercase).
- Video latar hero: `<video id="dst-bg-video-20" class="c-bg__media" muted playsinline autoplay loop><source src=".../homepage-video-720.mp4" type="video/mp4">` + tombol Pause/Play.
- Banner cookie: widget a consent widget eksternal; tidak ada di HTML mentah; tidak ada aturan position untuk banner di CSS situs.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Header biru gelap tetap di atas (position:sticky) | position:sticky, top:0, z-index:99 (terverifikasi di CSS; .site-header) | tidak berlaku (header tetap, tanpa gerakan animasi) | Terverifikasi |
| 2 | Banner cookie fixed kiri bawah | tidak tercatat (banner a consent widget, widget eksternal; tidak ada di HTML mentah; tidak ada aturan position untuk banner di CSS situs) | tidak tercatat | Belum terverifikasi |
| 3 | Video latar hero (muted autoplay loop) | autoplay, loop, muted (homepage-video-720.mp4, muted playsinline autoplay loop, terverifikasi di HTML mentah) | tidak berlaku (video autoplay loop) | Terverifikasi |
| 4 | Marquee (dst-marquee-left) | 20 detik (dst-marquee-left var(--dst--backtitle-marquee-duration): 20s linear infinite, terverifikasi di CSS) | linear | Terverifikasi |
| 5 | Transisi umum (tersering di CSS) | 0,3 detik (--dst--transition:.3s, tersering di CSS) | ease-in-out (tersering di CSS) | Terverifikasi |
| 6 | Dialog buka/tutup (openDialog / closeDialog) | 0,5 detik (openDialog/closeDialog .5s forwards; overlay-appear .5s cubic-bezier(.25,.46,.45,.94), terverifikasi di CSS) | cubic-bezier(.25, .46, .45, .94) | Terverifikasi |
| 7 | Garis scroll-down (dst-scroll-down-line-segment) | 1,8 detik (1.8s linear infinite reverse, terverifikasi di CSS) | linear | Terverifikasi |
| 8 | Denyut penghitung / muncul (counter-pulse / appear) | 0,3 detik / 1 detik (counter-pulse .3s ease-out; appear 1s linear both, terverifikasi di CSS) | ease-out / linear | Terverifikasi |
| 9 | prefers-reduced-motion di CSS | ADA (9 penyebutan di CSS) | tidak berlaku (animasi hanya saat motion diizinkan) | Terverifikasi |
| 10 | Tidak ada gerakan lain teramati | tidak ada gerakan lain teramati (teramati browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=9, B=1, X=0. Filled: 18/20.

## §9 Media
- Video: 1 di listing ("Unable to play media.", disabled); 6 di HTML mentah. Iframe: 1 di listing ("CACO Campus Map"); 1 di HTML mentah (tag manager). Gambar: 149 `<img>` di HTML mentah.
- Hero gelap/kosong pada pemuatan pertama dan setelah reload; video di listing berbunyi "Unable to play media.".

## §10 Testimoni
- Nama testimoni saja (teks testimoni tidak dikutip): Mira & Jonah Linden — SEEN; Pavel Pernell — SEEN; Kara Holm '04 — SEEN sebagian di tepi kanan; Jess Marlowe — listing-only.

## §11 Harga
- Tidak ada harga, biaya, atau angka tuition yang ditampilkan untuk satu pun layanan. Tidak ada literal "USD" di situs ini.

## §12 Perbedaan dan catatan
- Raw vs browser — H1 mentah ×1 "Top private Pre K–12 Civic Academy Co day Civic Academy Co in Civic Academy Co" (Title Case) vs H1 SEEN "TOP PRIVATE PRE K–12 Civic Academy Co DAY Civic Academy Co IN Civic Academy Co" (huruf besar semua); CSS situs mengatur --dst--h1-tt:uppercase; build memakai bentuk SEEN.
- Raw vs browser — video mentah 6 (1 video latar hero muted autoplay loop + 5 video kartu play-on-hover) vs listing 1 ("Unable to play media.", disabled); video latar hero ada di HTML mentah tetapi gagal diputar di browser.
- Raw vs browser — iframe mentah 1 (GTM saja) vs listing 1 ("CACO Campus Map"); iframe peta di-render JS, tidak ada di HTML mentah.
- Raw vs browser — alamat di halaman kontak dieja "100 Example Steet" (sic) di screenshot vs "Street" di footer; ejaan asli dipertahankan di masing-masing halaman build.
- Banner cookie muncul di /about, /contact, dan /careers tidak dapat dikonfirmasi dari screenshot atas langsung saja (hanya soal timing).
- Tidak ada literal "USD" di situs ini.
