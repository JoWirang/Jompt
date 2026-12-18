# PROMPT FINAL — REPLIKA 1:1 Tomasz Novak East (tomasznovakeast.example)
# URL: https://tomasznovakeast.example
# JENIS SITUS: Portfolio (multidisciplinary designer)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch) | Fase 0: 22 Nov 2026, 21:20–21:30 WIB (browser)
# Catatan: semua hex adalah PERKIRAAN VISUAL dari deskripsi "tema abu terang" —
# tidak ada hex atau nama font yang dipublikasikan oleh galeri maupun situs live.
# Spesifikasi lengkap: replika-oliver-gareis-spesifikasi.md. Laporan perbedaan:
# replika-oliver-gareis-laporan-beda.md. Replika hasil build:
# oliver-gareis/index.html (+ about.html, typomonday.html).
# Entri galeri Lapa Ninja dipublikasikan 31 Mar 2025 (Lapa Inspiration #13); replika ini
# mengikuti LIVE SITE SAAT INI (22 Nov 2026), bukan deskripsi galeri Maret 2025.
# Replika ini hanya untuk belajar dan referensi desain, bukan untuk dipublikasikan
# sebagai produk lain.

---

# PERAN
Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design,
UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web
Design, Accessibility, dan Modern Web Design Trends. Tugasmu: bangun ulang website
Tomasz Novak East (https://tomasznovakeast.example) agar SAMA PERSIS 1:1 dengan situs aslinya —
tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah,
mengubah, atau "memperbaiki" apa pun.

# ATURAN PALING PENTING (pelanggaran di bawah ini adalah kesalahan yang paling sering terjadi)
- SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil,
  jangan ubah tanda baca. "Great design turns information into experience" tetap begitu.
  "N 12.59019° / W 52.14375°" tetap begitu. "Henessey" tetap "Henessey" — jangan
  "diperbaiki" menjadi "Hennessy". "visual [design]" tetap terpotong seperti tercatat —
  jangan dilengkapi.
- JANGAN PERBAIKI TYPO/EJAAN ASLI. "Specialised" (bukan "Specialized") dipertahankan.
  "Linkedin" (bukan "LinkedIn") dipertahankan seperti tercatat di Fase 0.
- JANGAN UBAH ANGKA, HARGA, TANGGAL. "2020–Now" jangan jadi "2020–Present". "2x Site of
  the Day" jangan jadi "2× Site of the Day". "Week 181" jangan jadi "Week 182".
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup,
  banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau
  hiasan lain yang tidak ada di spesifikasi. KHUSUS: JANGAN tambah closing contact
  section "Let's work together", filter tahun/bidang, chip layanan, atau kontrol
  carousel prev/next — situs asli TIDAK punya elemen-elemen itu, meskipun audit dan
  generation prompt format lama Tole merekomendasikannya. Jangan "memperbaiki" tidak
  adanya rute kontak di homepage — tiru apa adanya.
- JANGAN UBAH MODEL INTERAKSI. Strip media aslinya ditampilkan dengan counter "01 / 04"
  dan perilakunya TIDAK terverifikasi — jangan dibuat carousel yang berfungsi bila
  perilakunya tidak terverifikasi. Video aslinya tidak bisa diputar saat observasi —
  jangan dibangun sebagai pemutar video yang berfungsi dengan isi karangan.
- JANGAN UBAH ARSITEKTUR HALAMAN. Multi-page tetap multi-page; Home + About +
  TypoMonday Club tetap tiga halaman terpisah; jangan jadikan satu halaman panjang,
  jangan tambah halaman Online Course/Hire Me/Course Login/Imprint/Privacy Policy
  yang isinya tidak tercatat.
- JANGAN PINDAH ELEMEN. Koordinat "N 12.59019° / W 52.14375°" aslinya di footer homepage —
  tetap di footer. Promo kursus aslinya di halaman TypoMonday Club — tetap di sana.
- JANGAN UBAH BERAT FONT. Berat font tidak tercatat pastinya — jangan dibuat extra-bold.
- JANGAN BEKUKAN ANIMASI TRANSIEN. Animasi yang terverifikasi hanya tipografi raksasa
  scroll-linked dan dialog MENU (§8A) — jangan membangun animasi reveal/word-by-word
  dari rekomendasi generation prompt Tole.
- JANGAN GANTI FOTO/VIDEO DENGAN SEMBARANGAN. Media berhak cipta — 23 video homepage
  isinya TIDAK TERVERIFIKASI; pakai placeholder jujur berlabel "Video — content not
  verified", catat sebagai perbedaan di laporan verifikasi. JANGAN mengarang isi video.
- JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
- Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli,
  JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

---

# SPESIFIKASI (ringkasan dari Fase 2 — teks lengkap ada di spesifikasi)

## 1. IDENTITAS
Tomasz Novak East — https://tomasznovakeast.example — Portfolio, multidisciplinary designer
(Hamburg-based, Jerman), founder of typomonday.com. Dibangun di Webflow.
Observasi: Fase 1 (Tole) 22 Nov 2026 (text/DOM fetch) + Fase 0 22 Nov 2026, 21:20–21:30 WIB (browser).

## 2. PETA SITUS
Multi-page. Homepage https://tomasznovakeast.example Nav: Portfolio (anchor homepage),
About /about, TypoMonday Club /year/2026, Online Course, Hire Me, Course Login
(halaman login — tidak dimasuki, tidak dibangun).
- Footer homepage (tanpa heading kolom): teks + Reach Out / Linkedin / X / Instagram +
  "N 12.59019° / W 52.14375°". URL tautan tidak tercatat.
- Halaman legal: Imprint, Privacy Policy (URL tidak tercatat).
- Konten STATIS tapi SANGAT berbasis video: 23 video di homepage, semuanya
  "Unable to play media" di browser Fase 0 — isi TIDAK TERVERIFIKASI. Halaman butuh
  ~8–10 detik untuk ter-render (kosong di awal). Tema abu terang; Inggris saja;
  tidak ada toggle gelap/terang, tidak ada pemilih bahasa.

## 3. PALET WARNA (perkiraan visual — BUKAN nilai stylesheet)
Latar abu terang #e8e8e6; teks utama near-black #1a1a1a; teks sekunder abu #6b6b6b;
garis pemisah #d4d4d2. Tidak ada warna aksen situs yang tercatat — warna datang dari
citra proyek masing-masing (Michael Bay: teks display hijau tebal di atas fotografi
dusty/smoky; Profihost: black-and-white). Chrome portfolio netral dan tenang.

## 4. TIPOGRAFI
Tidak ada nama font yang dipublikasikan — jangan karang nama font. Display face besar
dan percaya diri untuk hero quote dan judul proyek; sans netral untuk isi dan metadata;
kontras ukuran sangat besar antara judul dan isi. Hero: wordmark raksasa "Tomasz Novak East".
Metadata proyek ("Year", "Creative Fields", "About") kecil dan polos. Berat font
tidak tercatat pastinya.

## 5. LAYOUT UMUM
Satu kolom vertikal, galeri karya yang di-scroll dari atas ke bawah; whitespace editorial
yang lega. Setiap studi kasus memakai blok berulang yang sama: judul, "Year" + tahun,
"Creative Fields" + daftar bidang, "About" + paragraf cerita first-person, strip media
dengan counter "01 / 04".

## 6. URUTAN SECTION
Homepage (atas ke bawah): Header/nav → Hero (wordmark "Tomasz Novak East" + quote + intro +
"AVAILABLE FOR FREELANCE") → Services → 9 case studies (2025 → 2024 → 2023) →
Footer (tanpa heading kolom).
About (/about): Header/nav → "Bio" + paragraf pertama → daftar klien → riwayat kerja →
penghargaan → email hello@tomasznovakeast.example → footer.
TypoMonday Club (/year/2026): Header/nav → arsip Week 153–181 → promo kursus →
footer "TYPOMONDAY CLUB…".

## 7. PER SECTION (teks verbatim)
### Header
Nav: Portfolio, About, TypoMonday Club, Online Course, Hire Me, Course Login.
Bentuk wordmark/logo header TIDAK tercatat (pendekatan: teks "Tomasz Novak East").

### Hero (homepage)
Wordmark raksasa: "Tomasz Novak East". Quote: "Great design turns information into experience".
Intro: "Award winning Germany-Based Multidisciplinary Designer, specializing in web design & interaction design."
Status: "AVAILABLE FOR FREELANCE". TIDAK ADA tombol di hero.

### Services (homepage)
"Services, Web Design, Interaction Design, E-Commerce, Visual Design, Product"
— sebagai baris teks, BUKAN chip.

### Case studies — pola berulang
Tiap blok: judul, "Year" + tahun, "Creative Fields" + daftar bidang, "About" + paragraf
cerita, strip media dengan counter "01 / 04" (Luxury Presence: "01").
KONFLIK: Tole menyebut strip "4-image"; Fase 0 menyebut 23 video "Unable to play media".
Isi media TIDAK TERVERIFIKASI — pakai placeholder jujur.

### Michael Bay Studios — 2025 — Web Design, Interaction Design, Motion Design, User Experience
About: "If I could design a website for anyone, it would be Michael Bay. His films shaped the way I think about rhythm, contrast, and visual energy. This is my take - cinematic, bold, unapologetic. So Michael, if you see this and would like to have this as your official site, hit me up." /
"Here’s our concept for the webflow × contraHQ challenge. Heavy typography. Glitch. Pure energy. Development by jonasarleth"
Strip: "01 / 04". Visual: bold/cinematic, teks display hijau tebal di atas fotografi dusty/smoky (teks hijaunya tidak tercatat verbatim).

### Vast Space — 2025 — Interaction Design, Motion Design
About: "I designed an interactive roadmap experience for Vast Space that transforms complex information about space stations, missions, research, and hardware development into an intuitive and engaging journey. Designed for large touch displays and tablets, the experience combines immersive 3D visuals, motion-driven interactions, and clear information architecture to help users explore Vast’s vision for the future of commercial space habitation while making highly technical aerospace concepts accessible to a broader audience."
Strip: "01 / 04".

### NASCAR — 2025 — Visual Design, Web Design, Interaction Design, Motion Design, 3D Rendering
About: "As a lifelong NASCAR fan, I set out to reimagine the sport’s visual identity through a complete concept redesign spanning branding, web design, broadcast graphics, motion design, and a fully 3D-rendered launch trailer. The project challenged me to explore new creative disciplines, from designing immersive Apple Vision Pro experiences to developing a dynamic broadcast package for live events. At its core, the concept combines bold visuals, motion-driven storytelling, and immersive digital experiences to capture the speed, energy, and excitement that define NASCAR."
Strip: "01 / 04".

### Profihost — 2024 — Web Design, Interaction Design, 3D Rendering
About: "I partnered with Profihost to reimagine how hosting services are presented in the German market. Rather than relying on the aggressive sales tactics common throughout the industry, the goal was to create a premium brand experience built around trust, performance, and exceptional service. Through a refined black-and-white visual language, thoughtful UX, and high-end 3D renderings inspired by modern technology brands, the project positions Profihost as a sophisticated and trustworthy provider that stands apart from traditional hosting competitors."
Strip: "01 / 04".

### Bernie Leung — 2024 — Web Design, Interaction Design, Motion Design
About: "Commissioned by Stitzlein Studio, I designed and developed the website for Bernie Leung, one of the Bay Area’s leading luxury real estate agents. The goal was to translate the studio’s elevated brand vision into a digital experience that reflects the same level of sophistication, attention to detail, and personalized service that defines Bernie’s work. Through refined typography, immersive imagery, subtle motion, and a carefully structured user experience, the website creates a premium online presence that feels timeless, elegant, and tailored to the luxury real estate market."
Strip: "01 / 04".

### Lusis — 2024 — Web Design, Interaction Design, User Experience
About: "Created in collaboration with Stitzlein Studio, Lusis is a bold healthcare technology brand designed to stand apart in a rapidly evolving diagnostic testing industry. As part of the design team, I contributed to the website experience, helping translate the brand’s vibrant visual identity into a modern and engaging digital platform. Through thoughtful layouts, strong visual storytelling, motion, and a carefully crafted user experience, the website positions Lusis as an innovative leader while making complex healthcare solutions approachable and easy to understand."
Strip: "01 / 04".

### Bleecker Street Media — 2023 — Web Design, Interaction Design, User Experience, Motion Design
About: "As a longtime admirer of Bleecker Street Media and its films, this project was an opportunity to create a digital experience that reflects the studio’s unique approach to storytelling. Rather than following the conventions of traditional movie studio websites, I focused on an editorial design language that combines elegant typography, generous whitespace, and cinematic interactions. Enhanced by motion design and film-inspired transitions, the experience aims to capture the sophistication, emotion, and craftsmanship that define the Bleecker Street brand."
Strip: "01 / 04".

### Luxury Presence — 2023 — Interaction Design, Motion Design
About: "Following a successful collaboration on the Jade Mills project, Luxury Presence invited me back to create a series of motion design pieces showcasing new platform features and tools. Working closely with the team, I developed storyboards and animations that transform complex product functionality into clear, engaging visual stories. The project included a fully animated feature walkthrough, looping product animations, and social media content designed to highlight the platform’s capabilities while making the user experience easy to understand and visually compelling."
Strip: "01" (seperti tercatat — bukan "01 / 04").

### Ocean Ramsey — 2023 — Web Design, User Experience, Interaction Design, Motion Design
About: "Inspired by conservationist and free diver Ocean Ramsey, this self-initiated concept project was an opportunity to explore editorial web design, visual storytelling, and motion design in a new context. I designed a series of immersive pages covering marine conservation, training programs, courses, and e-commerce, combining elegant typography, rich imagery, and thoughtful layouts. To further enhance the experience, I incorporated subtle animations and transitions that reflect the fluidity and movement of the ocean, creating a calm yet engaging digital experience."
Strip: "01 / 04".

### Footer (homepage)
Tanpa heading kolom:
"A multidisciplinary designer trusted by clients. Specialised in web design, interaction, and visual [design]"
"Available for freelance projects."
Tautan: "Reach Out", "Linkedin", "X", "Instagram" (URL tidak tercatat).
"N 12.59019° / W 52.14375°"
TIDAK ADA quote testimonial klien di homepage. Baris copyright homepage TIDAK tercatat.

### About (/about)
Heading: "Bio". Paragraf pertama: "I'm a Hamburg-based, award-winning multidisciplinary designer with a deep passion for typography and extraordinary layouts. My work blends aesthetics with functionality, creating bold, striking, and immersive visual experiences."
Klien: Nike, Recall.ai, AKQA, Geni AI, Honda, Audi, OTTO, Henessey, VW, Stitzlein Studio, ONTO, EA Games, Miles & More, Luxury Presence, UX&I, Deontay Wilder.
Riwayat kerja: "2020–Now" Freelancer; "2017–2020" Appico Lead Designer; "2013–2017" Appico Designer.
Penghargaan: "Awwwards 2x Site of the Day"; "TheFWA 1x Site of the Day + 1x Mobile of the Day"; "Behance 8x Featured Projects".
Email: hello@tomasznovakeast.example.
Heading section klien/riwayat/penghargaan TIDAK tercatat — jangan dikarang.

### TypoMonday Club (/year/2026)
Arsip poster tipografi mingguan, Week 153–181 (2026), tiap entri menyebut font-nya.
Font yang tercatat: Week 181 "Aeonik"; Week 180 "Minion Pro & NB International".
Font Week 153–179 TIDAK tercatat — penanda "[font not recorded]".
Promo kursus (berulang; frekuensi/posisi tidak tercatat — satu blok):
"LEARN AWARD-WINNING WEB DESIGN & FINALLY START CHARGING HIGHER PRICES" / "Join My Online Course".
Footer: "TYPOMONDAY CLUB" / "Designed & Crafted with Love by Tomasz Novak East" /
"©2026 Tomasz Novak East. All rights reserved." / "Imprint", "Privacy Policy".

## 8. KOMPONEN & INTERAKSI
- Strip media: counter "01 / 04" konsisten (Luxury Presence "01"). Perilaku strip
  (carousel/scroll/statis) TIDAK terverifikasi — tampilkan sebagai deret placeholder
  statis; JANGAN bangun kontrol prev/next.
- Video: 23 video homepage "Unable to play media" saat Fase 0 — isi TIDAK TERVERIFIKASI.
  Placeholder jujur berlabel "Video — content not verified".
### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 4 gerakan. Belum teramati: 8 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---------|--------|----------|-----------------|--------|
| 1 | Render awal kosong | load | Halaman abu-abu muda kosong; konten muncul setelah ~5 detik (batch 12, 23 Nov 2026); Fase 0 mencatat ~8–10 detik | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset + inspeksi animasi batch 12, 23 Nov 2026) |
| 2 | Tipografi raksasa "Tomasz Novak East" scroll-linked | scroll | Nama raksasa bergerak/menerjemah mengikuti scroll: setelah satu halaman scroll "Tomasz Novak East" di atas dan "Tomasz Novak East" muncul di bawah dengan monogram hias; scroll lebih jauh hanya "REIS" terlihat di kanan atas, terpotong | tidak tercatat | Terverifikasi (sumber: inspeksi animasi batch 12, 23 Nov 2026) |
| 3 | Pill "MENU" fixed + dialog vertikal | klik | Pill hitam "MENU" fixed di tengah bawah; klik membuka dialog vertikal hitam berisi "PORTFOLIO", "ABOUT", "TYPOMONDAY CLUB", "ONLINE COURSE", "HIRE ME"; klik lagi menutupnya | tidak tercatat | Terverifikasi (sumber: inspeksi animasi batch 12, 23 Nov 2026) |
| 4 | Hero diam tanpa gerakan kontinu | diam (setelah load) | Setelah load, 0,0% piksel sampel berubah selama 4 detik — tidak ada gerakan kontinu saat diam | tidak tercatat | Terverifikasi (sumber: inspeksi animasi batch 12, 23 Nov 2026) |
| 5 | Preloader (teks/spinner/counter) | load | Tidak ada teks preloader, spinner, atau counter yang terlihat; hanya layar abu-abu kosong sebelum konten muncul | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: tidak ada preloader yang terlihat di sesi batch 12; apakah ada preloader tersembunyi/cepat tidak dapat dipastikan |
| 6 | Video homepage terputar | auto | Ke-23 elemen video menampilkan "Unable to play media" [disabled]; tidak ada yang main di sesi ini — "video tidak main di sini", bukan "tidak ada video" | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: isi video tidak terverifikasi; perlu browser yang bisa memutar video |
| 7 | Marquee/ticker | auto | Tidak ada marquee yang teramati di sesi ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: tidak ada marquee yang terlihat di sesi batch 12 |
| 8 | Fade-and-rise tiap blok case-study saat masuk viewport | scroll | Blok case-study memudar dan naik saat masuk viewport | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 9 | Strip media scroll horizontal + counter "01 / 04" berubah | klik | Strip gambar bergeser horizontal dengan kontrol prev/next; counter berubah mengikuti posisi | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta; batch 12 hanya mengamati nomor galeri statis "01–06 / 06", "01–16 / 16", "01–08 / 08" dan tidak mengetes pergantian slide) |
| 10 | Judul proyek bergeser sedikit saat hover | hover | Judul proyek bergeser sangat sedikit saat hover | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 11 | Quote hero memudar masuk kata demi kata | load | Quote hero memudar masuk kata demi kata | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 12 | Filter tahun/bidang menyaring daftar karya tanpa reload | klik | Filter di atas daftar karya menyaring sembilan case study tanpa reload halaman | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
- Filter tahun/bidang: rekomendasi audit format lama — BUKAN situs asli, TIDAK dibangun.
- Loader: tidak terverifikasi apakah ada (hanya render kosong ~8–10 detik yang teramati).
- State: empty/loading/error/hover sistematis TIDAK tercatat, kecuali state error video
  ("Unable to play media").

## 9. ALUR
Tidak ada alur form/keranjang/checkout/pencarian. Alur hanya navigasi: nav → halaman
terkait; "Course Login" → halaman login (tidak dimasuki, tidak dibangun).

## 10. RESPONSIF
Diamati hanya di DESKTOP. Layout tablet/mobile BELUM TERVERIFIKASI — jangan ditebak dari
desktop. Replika memakai fallback responsif dasar (asumsi, dicatat sebagai perbedaan).

## 11. YANG TIDAK ADA
Tidak ada tombol CTA di hero; tidak ada quote testimonial klien di homepage; tidak ada
closing contact section "Let's work together"; tidak ada filter tahun/bidang; tidak ada
form, kolom pencarian, keranjang, checkout, popup, modal, banner cookie, newsletter;
tidak ada pengalih bahasa; tidak ada toggle gelap/terang. Aplikasi/halaman di balik
login tidak dibangun.

## 12. YANG BELUM PASTI
- KONFLIK MEDIA STRIP: Tole menyebut strip "4-image" (47 gambar); Fase 0 menyebut
  23 video "Unable to play media". Sifat media, distribusi ke 9 proyek, dan isi tiap
  video TIDAK TERVERIFIKASI — perlu observasi ulang dengan video yang bisa diputar.
- KONFLIK NAV/ARSITEKTUR: Tole menyatakan nav "tidak terverifikasi" dan menyarankan
  rebuild satu halaman tanpa footer; Fase 0 membuktikan multi-page dengan nav
  Portfolio/About/TypoMonday Club/Online Course/Hire Me/Course Login + footer.
  Build mengikuti Fase 0.
- Footer homepage: "visual [design]" terpotong di ekstraksi — kata lengkap tidak terverifikasi.
- Bentuk wordmark/logo header; urutan persis tampilan hero; bentuk tampilan baris Services.
- URL: Online Course, Hire Me, Course Login, Reach Out, Linkedin, X, Instagram,
  Imprint, Privacy Policy — tidak tercatat.
- Isi Online Course, Hire Me, Course Login, Imprint, Privacy Policy — tidak tercatat;
  tidak dibangun pada pass ini.
- Paragraf lanjutan About; heading section About; footer halaman About (memakai footer
  homepage sebagai pendekatan).
- TypoMonday Club: font Week 153–179, judul/teks tiap poster, heading halaman arsip,
  frekuensi/posisi promo kursus, navigasi tahun lain — tidak tercatat.
- Teks display hijau tebal pada gambar Michael Bay — tidak tercatat verbatim.
- Perilaku strip media, hover, animasi, perilaku header saat scroll, lebar maksimum,
  padding, jarak antar-section, radius, bayangan — tidak tercatat.
- KONFLIK §11 vs batch 12 (23 Nov 2026): §11 menyatakan tidak ada popup/modal yang teramati, tetapi inspeksi batch 12 memverifikasi pill hitam "MENU" fixed di tengah bawah yang membuka dialog vertikal hitam ("PORTFOLIO", "ABOUT", "TYPOMONDAY CLUB", "ONLINE COURSE", "HIRE ME"). Build saat ini tidak punya pill MENU/dialog ini — perlu perbaikan build.
- Waktu render awal: Fase 0 mencatat ~8–10 detik, batch 12 mencatat ~5 detik — variasi kondisi load, bukan konflik; keduanya terdokumentasi di §8A baris 1.
- Semua hex: perkiraan visual; nama font: tidak ada yang dipublikasikan.
- Layout tablet/mobile — belum terverifikasi. Loader — tidak terverifikasi apakah ada.
- Judul halaman (title tag) — tidak tercatat.
- Foto/gambar/video berhak cipta: tidak bisa disalin mentah — pakai placeholder dan
  stand-in, catat sebagai perbedaan.
- Galeri Lapa Ninja (Mar 2025) vs live site saat ini: live site sudah berubah;
  replika mengikuti live site 22 Nov 2026.

---

# INSTRUKSI BUILD
Bangun situs HANYA dari spesifikasi di atas. Jangan membuka situs asli lagi untuk "menambah-nambah"
di luar spesifikasi.
- Homepage: oliver-gareis/index.html — hero + services + 9 case studies + footer.
- About: oliver-gareis/about.html — "Bio" + daftar klien + riwayat kerja + penghargaan + email.
- TypoMonday Club: oliver-gareis/typomonday.html — arsip Week 153–181 + promo kursus + footer.
- Online Course, Hire Me, Course Login, Imprint, Privacy Policy: TIDAK dibangun pada pass ini
  (isi tidak tercatat); tautan ke halaman tersebut memakai href "#" dengan komentar penjelas.
- Teknologi: HTML + CSS + JS (framework bebas). Satu file per halaman, self-contained.
- Media berhak cipta: pakai placeholder jujur + stand-in gradien netral, catat sebagai
  perbedaan di laporan verifikasi.

# VERIFIKASI (setelah build)
Buka replika dan situs asli berdampingan, scroll keduanya dari atas sampai bawah, section demi
section, halaman demi halaman. Buat laporan perbedaan dengan format: No. | Halaman | Section |
Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas
(Critical/High/Medium/Low). Urutkan dari yang paling merusak kemiripan: (1) arsitektur salah,
tipografi & pemecahan kata, model interaksi salah; (2) elemen hilang dan elemen karangan yang
harus dihapus; (3) teks diparafrase, typo "diperbaiki", angka berubah; (4) detail kecil: spasi,
tanda baca, posisi tanggal, styling tautan, warna aksen berlebihan.

# HASIL YANG DIHARAPKAN
1. `replika-oliver-gareis-spesifikasi.md` — spesifikasi 12 section (sudah ada).
2. `replika-oliver-gareis-laporan-beda.md` — laporan perbedaan (sudah ada).
3. `prompt-replika-oliver-gareis-final.md` — file ini.
4. Replika hasil build: `oliver-gareis/index.html`, `oliver-gareis/about.html`,
   `oliver-gareis/typomonday.html`.
