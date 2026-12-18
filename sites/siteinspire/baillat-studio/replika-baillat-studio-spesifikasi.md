# Spesifikasi Replika — Sable & Co Plus

- **URL situs:** https://sablecoplus.example (root redirect ke https://sablecoplus.example)
- **Nama situs:** Sable & Co Plus
- **Jenis situs:** Portofolio / company profile studio desain & produksi (studio kreatif)
- **Tanggal observasi:** Kamis, 26 November 2026, 13:02–13:07 +03 (observasi visual live desktop, 1919×998)
- **Sumber observasi:** `~/workspace/replika-website-270/inspeksi-visual-batch29-2026-11-26.md`, section "Sable & Co Plus"
- **Catatan:** nilai hex di bawah adalah perkiraan visual dari screenshot, bukan nilai dari stylesheet asli.

## §1 IDENTITAS

- **Nama:** Sable & Co Plus
- **URL:** https://sablecoplus.example → redirect ke https://sablecoplus.example
- **Jenis situs:** Portofolio studio desain grafis dan produksi (Montréal, Kanada), berbahasa Inggris/Prancis.
- **Tanggal observasi:** Kamis, 26 November 2026, 13:02–13:07 +03.
- **Karakter situs:** Latar putih dominan, tipografi stencil hitam besar (display), jam melingkar live di hero, strip gambar full-width yang berputar otomatis, daftar proyek dengan filter kategori, halaman About dengan grafik stencil/bracket hitam oversized yang persisten saat scroll, halaman Let's Talk berlatar hitam dengan form.
- **Tidak ada:** harga layanan, plan, billing toggle, free trial, sign-in, keranjang/checkout, blog, halaman pricing, halaman contact terpisah, halaman careers terpisah.

## §2 PETA SITUS

Situs BANYAK HALAMAN. Halaman yang teramati live dan direplikasi:

| Halaman | URL asli | File replika | Cara dicapai |
|---|---|---|---|
| Home | https://sablecoplus.example | `index.html` | URL root (redirect) |
| About | https://sablecoplus.example | `about.html` | Link "About us" (teaser homepage), "ABOUT" (menu/footer) |
| Let's Talk | https://sablecoplus.example | `let-s-talk.html` | Link "Let's work together" (homepage), "LET'S TALK" (menu/footer) |
| Page Not Found | (404 situs) | `not-found.html` | URL yang tidak ada, mis. /pricing, /blog, /contact, /careers |

Halaman yang URL-nya diverifikasi hanya dari target link, TIDAK dibuka, dan TIDAK direplikasi sebagai halaman (link di build mengarah ke `not-found.html`):

- Identity — https://sablecoplus.example
- Advertising — https://sablecoplus.example
- Multimedia — https://sablecoplus.example
- CGI + Motion — https://sablecoplus.example

URL yang 404 (halaman 404 situs, judul "Sable & Co Plus", H1 "PAGE NOT FOUND!", teks "THE PAGE YOU ARE LOOKING FOR COULD NOT BE FOUND."): /pricing dan /en/pricing, /blog dan /en/blog, /contact dan /en/contact, /careers dan /en/careers — semuanya tanpa redirect.

Versi Prancis (link "Français" di menu) tidak diklik dan tidak direplikasi.

Halaman proyek individual tidak dibuka dan tidak direplikasi; judul proyek di homepage adalah teks/link tanpa halaman tujuan yang terverifikasi.

## §3 PALET WARNA

Semua hex adalah PERKIRAAN VISUAL dari screenshot.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Putih | #FFFFFF | Latar homepage, About, loader, halaman 404 |
| Hitam | #111111 / #000000 | Teks utama, H1 stencil, grafik stencil About, hamburger |
| Hitam pekat | #000000 | Latar halaman Let's Talk, teks stencil putih di atasnya |
| Putih (teks di hitam) | #FFFFFF | Heading "LET'S TALK", label form di halaman Let's Talk |
| Abu-abu samar | #999999 (perkiraan) | Teks "Loading..." di tengah loader |
| Warna gambar | beragam | Blok pengganti gambar proyek (kain hijau/emas, kalender kucing, panggung biru, tekstur perak, bentuk 3D merah di About) — foto asli diganti blok berlabel CSS |

Tidak ada warna aksen yang dominan di luar hitam/putih; gambar proyek adalah satu-satunya sumber warna.

## §4 TIPOGRAFI

- **Font display:** tipografi stencil hitam besar, huruf kapital semua — dipakai untuk H1 "DESIGN, PRODUCTION & CRAFTSMANSHIP", heading "LET'S TALK", headline About "EVERYTHING CAN BECOME UNIQUE GIVEN ENOUGH LOVE", "ART X ENERGY = MOVEMENT", dan H1 "PAGE NOT FOUND!". Berat: bold (teramati). Huruf stencil dengan celah potong khas.
- **Font isi:** sans-serif grotesque regular — dipakai untuk teks paragraf, deskripsi layanan, teks proyek, footer, dan label form.
- **Font label/navigasi:** sans-serif huruf kapital — dipakai untuk item menu ("IDENTITY 77", "ABOUT", "LET'S TALK"), filter proyek, dan link sosial.
- **Alignment:** H1 hero rata kiri (teramati); teks section rata kiri; heading Let's Talk rata kiri.
- **Ukuran relatif:** H1 hero sangat besar (beberapa baris); H2 section ("Contact us") besar; teks isi ukuran reguler; teks footer/menu ukuran kecil.
- **Line-height:** tidak tercatat (tidak diukur).

## §5 LAYOUT UMUM

- Full-bleed: strip gambar hero full-width; konten teks memakai padding sisi yang lebar (teramati di screenshot desktop 1919×998).
- Header: satu baris — "Sable & Co Plus" kiri atas, hamburger "Toggle menu" melingkar kanan atas. Header tidak tercatat berubah saat scroll.
- Jarak antar-section: besar, dengan banyak ruang putih.
- Garis pemisah: tidak tercatat ada garis pemisah yang menonjol.
- Radius sudut: 0 (kotak, tajam) pada sebagian besar elemen; tombol hamburger melingkar (bulat).
- Bayangan: tidak tercatat.

## §6 URUTAN SECTION PER HALAMAN

### Homepage (https://sablecoplus.example)
1. Loader (layar putih "Loading...", lalu halaman)
2. Header (state tertutup): "Sable & Co Plus" + hamburger "Toggle menu"
3. Hero: jam melingkar live + H1 "DESIGN, PRODUCTION & CRAFTSMANSHIP"
4. Strip gambar full-width (carousel otomatis)
5. "SERVICES" — 4 layanan bernomor 01–04
6. "Contact us" (H2) + teks + link "Let's work together"
7. "All Projects (115)" + filter kategori + 25 proyek tercantum
8. Teaser About + statistik + link "About us"
9. Footer

### About (https://sablecoplus.example)
1. Loader (layar putih "Loading...")
2. Header (sama seperti homepage)
3. Grafik stencil/bracket hitam oversized persisten ("Sable & Co Plus" di tengah + gambar proyek kecil miring di tengah)
4. Headline "EVERYTHING CAN BECOME UNIQUE GIVEN ENOUGH LOVE" (dua kali)
5. Intro (diringkas dalam observasi)
6. "↓ Holistic approach ↓" + teks
7. Daftar layanan (11 layanan)
8. Klien "45+"
9. Tim (hanya Jean-Sébastien Sable & Co Plus) + "Apply here"
10. "Join our team"
11. Penghargaan
12. Penutup "ART X ENERGY = MOVEMENT"
13. Footer

### Let's Talk (https://sablecoplus.example)
1. Layar hitam sesaat (sebelum render), lalu halaman berlatar hitam
2. Header (sama seperti homepage; menampilkan juga "hello@sablecoplus.example ↗︎")
3. Heading stencil putih "LET'S TALK"
4. Form (7 field + tombol "SEND")
5. Footer (latar hitam)

### Page Not Found (404 situs)
1. Loader (layar putih "Loading...")
2. Header (sama seperti homepage)
3. H1 "PAGE NOT FOUND!" + teks "THE PAGE YOU ARE LOOKING FOR COULD NOT BE FOUND."
4. Footer

## §7 PER SECTION

### Homepage — Header (state tertutup)
- Kiri atas: "Sable & Co Plus".
- Kanan atas: hamburger melingkar berlabel "Toggle menu".
- Menu fullscreen TIDAK pernah dibuka selama observasi; isinya diketahui dari DOM (lihat §7 Menu fullscreen).

### Homepage — Menu fullscreen (isi dari DOM, menu tidak pernah dibuka)
Isi menu, berurutan seperti di DOM:
- "Français"
- "© 2026"
- "IDENTITY 77"
- "ADVERTISING 9"
- "MULTIMEDIA 25"
- "CGI + MOTION 12"
- "ABOUT"
- "LET'S TALK"
- "Instagram", "Behance", "Vimeo", "LinkedIn", "Facebook"
- "Sable & Co Plus 773 rue Rachel E Montréal, Canada ↗︎"
- "+1 514 889 1853 ↗︎"

### Homepage — Hero
- Jam melingkar live dengan huruf "Sable & Co Plus" di sekeliling dial; angka 5–60 di dial; jarum menunjukkan sekitar 1:05–1:07 saat observasi.
- H1, persis: "DESIGN, PRODUCTION & CRAFTSMANSHIP" (tipografi stencil hitam besar).
- TIDAK ada subtext hero.
- TIDAK ada tombol hero.

### Homepage — Strip gambar full-width (di bawah H1)
- Gambar berubah di antara observasi berurutan: kain hijau/emas, kalender kucing, panggung biru, tekstur perak (observasi juga mencatat "naskah beige" pada satu pergantian).
- Carousel gambar hero yang berputar otomatis, tanpa kontrol play/pause atau panah yang terlihat.
- Interval rotasi tidak tercatat.

### Homepage — SERVICES
Judul section: "SERVICES". Empat layanan, teks terpotong dengan "…" persis seperti teramati (jangan dilengkapi):

- "01 BRAND IDENTITY" — "We build identities that connect brands with people…"
- "02 ADVERTISING" — "We create ideas that push the boundaries of advertising"
- "03 MULTIMEDIA" — "We design immersive experiences that captivate and inspire"
- "04 CGI + MOTION" — "We create computer-generated imagery that brings brands to life"

### Homepage — Contact us
- H2: "Contact us"
- Teks: "We leverage the power of culture to create unique and meaningful experiences for brands and their audience."
- Link: "Let's work together" → /en/let-s-talk.

### Homepage — All Projects (115)
- Judul: "All Projects (115)".
- Filter: "IDENTITY 77", "ADVERTISING 9", "MULTIMEDIA 25", "CGI + MOTION 12".
- 25 proyek tercantum di homepage, SEMUANYA (format "Judul – Klien Kategori"):
  1. "MUSE – AURA Multimédia"
  2. "La semaine japonaise – YATAI Identity"
  3. "Le Printemps du MAC – MAC Multimedia"
  4. "Ciel – Hologramme CGI + Motion"
  5. "Aire commune – Aire commune Identity"
  6. "The Clock – Sable & Co Plus CGI + Motion"
  7. "The Advertising & Design Club of Canada – ADCC Identity"
  8. "Sublime – Centre Phi Multimedia"
  9. "Catlendar – Sable & Co Plus Identity"
  10. "Tennis Québec – Tennis Québec Identity"
  11. "TUX – TUX Identity"
  12. "DANS LES MÉDIAS – Festival du nouveau cinéma Identity"
  13. "HOMY – HOMY Studio Identity"
  14. "Age of Union – Age of Union Identity"
  15. "Ic3y Mag – Ic3y Mag Identity"
  16. "La Semaine Japon – YATAI Identity"
  17. "The Locomotive – Locomotive Identity"
  18. "Maché Shoni – Maché Shoni Identity"
  19. "La Semaine Japon 2024 – YATAI Identity"
  20. "Printemps Numérique – Printemps Numérique Identity"
  21. "Tennis Québec – Tennis Québec Identity"
  22. "Moog Audio – Moog Audio Identity"
  23. "Soubois – Soubois Identity"
  24. "Red Bull Music Academy – Red Bull Music Academy Identity"
  25. "MutekMX – MUTEK Identity"
- Total 115 proyek; hanya 25 yang tercatat — 90 proyek lainnya tidak tercatat.

### Homepage — Teaser About
- Teks, persis: "Sable & Co Plus, Montreal based, is a graphic design and production company that designs and creates immersive experiences for brands and their audience. We are passionate about what we do, and we believe that design can change the world."
- Statistik: "Est. 2014", "45+", "115 Projects", "20 Awards".
- Link: "About us".

### Homepage — Footer
Isi footer, berurutan:
- "Sable & Co Plus"
- "©2024"
- "IDENTITY 77", "ADVERTISING 9", "MULTIMEDIA 25", "CGI + MOTION 12"
- "ABOUT", "LET'S TALK"
- "Instagram", "Behance", "Vimeo", "LinkedIn", "Facebook"
- "Sable & Co Plus 773 rue Rachel E Montréal, Canada ↗︎"
- "+1 514 889 1853 ↗︎"
- CATATAN: footer menulis "©2024" sementara menu menulis "© 2026" — replika apa adanya, jangan "diperbaiki".
- TIDAK ada alamat email di footer homepage; email studio hello@sablecoplus.example muncul di halaman Let's Talk.

### About — Headline & intro
- Headline (muncul dua kali): "EVERYTHING CAN BECOME UNIQUE GIVEN ENOUGH LOVE".
- Intro: diringkas dalam observasi — desain dan pengalaman emosional mendekatkan manusia dan membantu brand mencapai potensi penuhnya. Teks intro lengkap verbatim tidak terekam.
- "↓ Holistic approach ↓" — "We move brands beyond the boundaries of modern communication…"
- Grafik stencil/bracket hitam oversized yang persisten dengan "Sable & Co Plus" di tengah dan gambar proyek kecil yang miring (bentuk 3D merah) di tengah, yang tetap terlihat saat scroll (grafik hero yang digerakkan scroll, bukan loader).

### About — Layanan
Daftar layanan, persis: "Creative Direction, Artistic Direction, Visual Identity, Branding, Graphic Design, Print, Scenography, Installation, Signage, Video Content, Web Design".

### About — Klien
- "45+", termasuk: "45 Degrees, 4U2C, Age of Union, Ballets Jazz de Montréal, C2 Montréal, Cirque du Soleil, Kia, Moment Factory, MUTEK, Shopify, Red Bull Music Academy".

### About — Tim
- Hanya satu orang tercantum: "Jean-Sébastien Sable & Co Plus — Creative Director, Founder".
- "Apply here" → mailto:hello@sablecoplus.example.

### About — Join our team
- Teks: "We are always looking for talented people to join our team. If you are interested in working with us, please send us your portfolio and resume."
- "Apply here ↗︎" → mailto:hello@sablecoplus.example.
- TIDAK ada daftar pekerjaan dan TIDAK ada gaji.

### About — Penghargaan
- "ADCC Awards 2025 5 prizes – Gold, Silver, Bronze – Tennis Québec, MAPP_MTL, Ic3y Mag"
- "Applied Arts Awards 2025 10 prizes"
- "IDEA Awards 2024 Gold for Locomotive – Manifesto"
- "IDEA Awards 2023 14 prizes – 8 Silver"

### About — Penutup
- "ART X ENERGY = MOVEMENT".

### Let's Talk — Header & heading
- Latar halaman hitam.
- Header juga menampilkan "hello@sablecoplus.example ↗︎".
- Heading stencil putih: "LET'S TALK".

### Let's Talk — Form (TIDAK diisi, TIDAK dikirim selama observasi)
Field/label, persis, berurutan:
1. "My name is*" — placeholder "Name"
2. "I work for*" — placeholder "Company"
3. "I would like my project to be completed for the" — tanggal, placeholder "mm/dd/yyyy"
4. "My budget is approximately around" — dropdown "Choose a ball park": "10K - 25K", "25K - 60K", "60K - 100K", "100K - 200K", "More than 200K"
5. "Please Contact me at*" — placeholder "hello@sablecoplus.example"
6. "I have contacted other agencies" — placeholder "Yes or no?": "Yes", "No", "I don't want to answer"
7. "I'm looking for a partner to assist me with*" — textbox besar, placeholder "Describe your project"
- Tombol: "SEND".
- Teks sukses tersembunyi di halaman (dari DOM): "Thank you! Thank you for contacting us! We'll get back to you as soon as possible, please check your mailbox for a confirmation of your request."
- String error "contact.generic_error" ada di DOM — didokumentasikan di sini, tidak ditampilkan di build.
- Satu-satunya angka uang di seluruh situs yang teramati adalah band budget di atas, TANPA simbol/kode mata uang — tulis persis "10K - 25K" dst., jangan tambahkan $, €, atau CAD.

### Page Not Found (404 situs)
- Judul browser: "Sable & Co Plus".
- H1: "PAGE NOT FOUND!"
- Teks: "THE PAGE YOU ARE LOOKING FOR COULD NOT BE FOUND."
- Tanpa redirect; URL tetap di alamat yang diminta.

## §8 KOMPONEN & INTERAKSI

- **Jam live hero:** jarum detik/menit/jam mengikuti waktu nyata; huruf "Sable & Co Plus" mengelilingi dial; angka 5–60.
- **Menu fullscreen:** dibuka/ditutup via hamburger "Toggle menu" — model interaksi tidak teramati (menu tidak pernah dibuka; isi dari DOM).
- **Carousel strip hero:** berganti gambar otomatis; tanpa kontrol play/pause atau panah yang terlihat; interval tidak tercatat.
- **Filter proyek:** tombol filter "IDENTITY 77", "ADVERTISING 9", "MULTIMEDIA 25", "CGI + MOTION 12" — perilaku filter tidak diuji live (tidak diklik).
- **Loader:** layar putih "Loading..." di setiap navigasi/reload; di halaman Let's Talk screenshot pertama justru seluruhnya hitam sebelum halaman hitam ter-render; durasi tidak tercatat.
- **Scroll reveal:** gambar/section proyek terungkap saat scroll ke bawah homepage.
- **Grafik stencil About:** grafik oversized tetap di viewport saat scroll (sticky).
- **Form Let's Talk:** submit menampilkan pesan sukses tersembunyi (teks dari DOM); perilaku submit tidak diuji (form tidak diisi/dikirim).
- **Tombol "close popup":** ada sebagai elemen pertama di DOM di setiap halaman, tapi tidak ada popup yang terlihat dan tidak diklik.
- **Hover state:** tidak diuji.
- **Tidak ada:** marquee, animated counter, panah carousel, cookie banner, elemen `<video>`, player video embedded, popup/modal yang terlihat, newsletter.

## §8A TABEL ANIMASI / GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Jarum jam hero bergerak real-time | Otomatis (waktu nyata) | Jarum detik/menit/jam maju mengikuti waktu nyata; jarum detik terlihat maju di antara observasi | tidak tercatat | V |
| 2 | Strip gambar hero berganti otomatis | Otomatis (interval) | Gambar full-width di bawah H1 berubah di antara observasi berurutan (kain hijau/emas → naskah beige → kalender kucing → panggung biru → tekstur perak); tanpa kontrol play/pause atau panah yang terlihat | tidak tercatat | V |
| 3 | Layar "Loading..." memudar ke halaman | Load / navigasi / reload | Layar putih dengan "Sable & Co Plus" kiri atas, dial jam kecil kanan bawah, teks samar "Loading..." di tengah, lalu berganti ke halaman; di Let's Talk layar pertama justru seluruhnya hitam sebelum halaman hitam ter-render | 300ms cubic-bezier(0.215,0.61,0.355,1) (opacity, .c-loading) | V |
| 4 | Gambar/section proyek terungkap saat scroll | Scroll (homepage) | Gambar dan section proyek muncul/terungkap saat di-scroll ke bawah | 600ms cubic-bezier(0.215,0.61,0.355,1) (transform, .u-anim-title is-inview; stagger per baris) | V |
| 5 | Grafik stencil oversized About tetap di viewport | Scroll (halaman About) | Grafik stencil/bracket hitam dengan "Sable & Co Plus" di tengah dan gambar proyek kecil miring (bentuk 3D merah) tetap terlihat saat scroll (sticky) | tidak tercatat | V |
| 6 | Menu fullscreen dibuka/ditutup via hamburger | Klik hamburger "Toggle menu" | Menu fullscreen muncul/menghilang — model transisi tidak teramati karena menu tidak pernah dibuka; isi menu diketahui dari DOM | 600ms cubic-bezier(0.645,0.045,0.355,1), delay 200ms (.c-nav::before transform/background); 800ms (height/z-index, .c-nav) | B |
| 7 | Filter proyek mengubah daftar proyek | Klik filter "IDENTITY 77" / "ADVERTISING 9" / "MULTIMEDIA 25" / "CGI + MOTION 12" | Daftar proyek tersaring berdasarkan kategori — perilaku tidak diuji live (filter tidak diklik) | tidak tercatat | B |
| 8 | Hover state pada link/tombol/gambar proyek | Hover | Perubahan visual saat hover — tidak diuji | tidak tercatat | B |
| 9 | Tombol "close popup" | Klik (tidak diklik) | Elemen pertama di DOM setiap halaman berlabel "close popup"; tidak ada popup yang terlihat, tombol tidak diklik | tidak tercatat | B |
| 10 | Pesan sukses form Let's Talk muncul setelah submit | Submit form | Pesan "Thank you! Thank you for contacting us! …" tampil setelah submit — perilaku submit tidak diuji (form tidak diisi/dikirim); teks pesan diketahui dari DOM | tidak tercatat | B |
| 11 | Marquee / ticker teks berjalan | — | Tidak ada di situs | — | X |
| 12 | Animated counter (angka menghitung naik) | — | Tidak ada di situs; statistik "45+", "115 Projects", "20 Awards" tampil statis | — | X |
| 13 | Panah / kontrol play-pause pada carousel hero | — | Tidak ada di situs; carousel hero berputar otomatis tanpa kontrol yang terlihat | — | X |
| 14 | Cookie banner muncul | — | Tidak ada di situs; pencarian teks "cookie" tidak menghasilkan konten | — | X |
| 15 | Video autoplay / pemutaran video | — | Tidak ada di situs; tidak ada elemen `<video>`; video hanya disebut dalam copy ("Video Content", "Video Production", "Photography and Videography") | — | X |

Ringkasan §8A: Total: 15 gerakan. Terverifikasi (V): 5 gerakan. Belum teramati (B): 5 gerakan. Tidak ada di situs (X): 5 gerakan.

## §9 ALUR

### Alur form Let's Talk (tidak dijalankan sampai selesai selama observasi)
1. Buka /en/let-s-talk (latar hitam, heading "LET'S TALK").
2. Isi "My name is*" (wajib), "I work for*" (wajib), tanggal target penyelesaian, pilih band budget dari dropdown, isi "Please Contact me at*" (wajib), pilih jawaban "I have contacted other agencies", isi deskripsi proyek di textbox besar.
3. Klik "SEND".
4. (Dari DOM, tidak diuji) Pesan sukses tampil: "Thank you! Thank you for contacting us! We'll get back to you as soon as possible, please check your mailbox for a confirmation of your request."
5. Form tidak dikirim ke mana pun selama observasi; tidak ada pengiriman yang diuji.

### Alur navigasi
1. Homepage → klik "About us" / "ABOUT" → /en/about.
2. Homepage → klik "Let's work together" / "LET'S TALK" → /en/let-s-talk.
3. Homepage → klik filter kategori → daftar proyek tersaring (perilaku tidak diuji).
4. URL yang tidak ada (/pricing, /blog, /contact, /careers) → halaman 404 situs "PAGE NOT FOUND!" tanpa redirect.

## §10 RESPONSIF

- Hanya viewport desktop (1919×998) yang terverifikasi.
- Layout mobile/tablet BELUM terverifikasi — jangan ditebak; build memakai viewport meta dan ukuran relatif, tampilan mobile tidak terverifikasi.
- Perilaku header saat scroll tidak tercatat.

## §11 YANG TIDAK ADA

- Halaman pricing (404 situs), plan, harga layanan, billing toggle, free plan/trial.
- Halaman blog (404 situs).
- Halaman contact terpisah (404 situs) — penggantinya Let's Talk.
- Halaman careers terpisah (404 situs) — penggantinya section "Join our team" di About; tidak ada daftar pekerjaan dan tidak ada gaji.
- Subtext hero dan tombol hero.
- Cookie banner (pencarian teks "cookie" tidak menghasilkan konten).
- Popup/modal yang terlihat; newsletter.
- Elemen `<video>`, tombol play, video autoplay, player embedded (Vimeo hanya ter-link di menu/footer).
- Alamat email di footer homepage (email hello@sablecoplus.example hanya di halaman Let's Talk).
- Marquee, animated counter, panah carousel, kontrol play/pause.
- Sign-in / akun.
- Halaman proyek individual (tidak dibuka).

## §12 YANG BELUM PASTI

- Menu fullscreen tidak pernah dibuka: isi menu diketahui dari DOM; model transisi/animasi buka-tutup, layout, dan urutan visual tidak terverifikasi.
- Interval rotasi carousel strip hero tidak tercatat; jenis transisi antar gambar (fade/geser/potong) tidak tercatat; urutan pasti gambar tidak tercatat (hanya 5 tampilan yang teramati).
- Durasi loader "Loading..." tidak tercatat (hilang dalam hitungan detik, tidak diukur).
- Perilaku filter proyek tidak diuji (tidak diklik); 90 dari 115 proyek tidak tercatat (hanya 25 tercantum di homepage).
- Teks layanan homepage terpotong dengan "…" — kelanjutan teks tidak terekam.
- Teks intro About diringkas dalam observasi — teks lengkap verbatim tidak terekam.
- Keempat halaman kategori (Identity, Advertising, Multimedia, CGI + Motion): URL diverifikasi hanya dari target link, halaman TIDAK dibuka.
- Versi Prancis (link "Français") tidak diklik.
- Link sosial (Instagram, Behance, Vimeo, LinkedIn, Facebook) tidak diklik; URL tujuan tidak terverifikasi.
- Tombol "close popup" (elemen pertama di DOM setiap halaman) tidak diklik; tidak ada popup yang terlihat.
- Perilaku submit form Let's Talk dan tombol "SEND" tidak diuji; string error "contact.generic_error" hanya ada di DOM.
- Hover state tidak diuji.
- Layout mobile/tablet tidak terverifikasi.
- Nilai hex adalah perkiraan visual dari screenshot, bukan nilai stylesheet asli.
- Font persis (nama family) tidak terverifikasi dari stylesheet; yang dicatat adalah jenis yang teramati (stencil display + sans-serif isi).
