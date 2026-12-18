# SPESIFIKASI REPLIKA — Tomasz Novak East (tomasznovakeast.example)
# URL: https://tomasznovakeast.example
# JENIS SITUS: Portfolio (multidisciplinary designer)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch live site). Fase 0: 22 Nov 2026, 21:20–21:30 WIB (browser)
# Catatan: SEMUA nilai hex di bawah ini adalah PERKIRAAN VISUAL, bukan nilai dari
# stylesheet. Tidak ada hex atau nama font yang dipublikasikan oleh galeri Lapa Ninja
# maupun situs live — warna dan tipografi dideskripsikan, tidak dikarang.
# Sumber: ~/workspace/handoff-tole-98-sites/lapa-ninja/09-oliver-gareis/prompt.md (catatan Fase 1 Tole)
# dan ~/workspace/replika-website-tole/lapa-fase-0-batch1-2026-11-22.md (Fase 0, situs 9).
# PENTING: entri galeri Lapa Ninja dipublikasikan 31 Mar 2025 (Lapa Inspiration #13),
# tapi live site sudah berubah sejak itu. Spesifikasi ini mengikuti LIVE SITE SAAT INI
# (22 Nov 2026), bukan deskripsi galeri Maret 2025.

---

## 1. IDENTITAS
- Nama situs: Tomasz Novak East
- URL: https://tomasznovakeast.example
- JENIS SITUS: Portfolio — multidisciplinary designer (Hamburg-based, Jerman), founder of typomonday.com. Dibangun di Webflow (aset cdn.prod.website-files.com, per catatan Tole).
- Judul halaman (title tag): tidak tercatat di kedua sumber — lihat section 12.
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026; Fase 0: 22 Nov 2026, 21:20–21:30 WIB.
- Sumber observasi: catatan Fase 1 Tole ditulis dari text/DOM fetch live site (bukan screenshot visual); Fase 0 dari pembukaan homepage, /about, dan /year/2026 di browser.
- Catatan perubahan sejak galeri: galeri Lapa Ninja (Mar 2025) mendeskripsikan desainer Hamburg "with a passion for typography & extraordinary layouts"; homepage live saat ini memimpin dengan karya konsep 2025 yang lebih baru (Michael Bay Studios, Vast Space, NASCAR). Audit mengikuti live site saat ini.

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page), bukan satu halaman. Homepage: https://tomasznovakeast.example
- Nav atas (terverifikasi di Fase 0, browser): Portfolio (anchor homepage), About https://tomasznovakeast.example TypoMonday Club https://tomasznovakeast.example Online Course, Hire Me, Course Login (halaman login — TIDAK dimasuki, sesuai instruksi).
  - Catatan: catatan Fase 1 Tole TIDAK memverifikasi label nav (text fetch tidak mengembalikan label nav — Tole menulis nav "tidak terverifikasi" dan menyarankan "Work / About / Contact"). Label nav di atas berasal dari Fase 0. URL Online Course dan Hire Me TIDAK tercatat — lihat section 12.
- Footer (homepage): tanpa heading kolom — "A multidisciplinary designer trusted by clients. Specialised in web design, interaction, and visual [design]" / "Available for freelance projects." / Reach Out, Linkedin, X, Instagram, "N 12.59019° / W 52.14375°". URL tautan Reach Out / Linkedin / X / Instagram TIDAK tercatat — lihat section 12.
- Halaman legal: Imprint dan Privacy Policy (tercatat di footer TypoMonday Club; URL tidak tercatat).
- Halaman login/paywall: Course Login — halaman login, tidak dimasuki, tidak dibangun. Online Course — halaman kursus; isi tidak tercatat, tidak dibangun pada pass ini.
- Urutan replikasi (per instruksi tugas): Home (/), About (/about), TypoMonday Club (/year/2026). Online Course, Hire Me, Course Login, Imprint, Privacy Policy tidak dibangun pada pass ini.
- Sifat konten: konten portfolio STATIS, tapi SANGAT berbasis video: 23 video di homepage, semuanya menampilkan "Unable to play media" di browser Fase 0 — isi video TIDAK TERVERIFIKASI (lihat section 12). Halaman butuh ~8–10 detik untuk ter-render (kosong di awal). Tema abu terang; Inggris saja; tidak ada toggle gelap/terang terlihat. Tidak ada mode gelap/terang, tidak ada pemilih bahasa.

## 3. PALET WARNA (perkiraan visual — BUKAN nilai stylesheet)
- Latar: abu terang / near-white — perkiraan visual #e8e8e6 (tema abu terang menurut Fase 0). Tidak ada hex yang dipublikasikan; nilai ini perkiraan dari deskripsi "tema abu terang".
- Teks utama: near-black — perkiraan visual #1a1a1a.
- Teks sekunder/meta: abu — perkiraan visual #6b6b6b.
- Garis pemisah: abu muda — perkiraan visual #d4d4d2.
- Aksen: tidak ada warna aksen situs yang tercatat. Warna muncul dari citra proyek masing-masing — proyek Michael Bay memakai teks display hijau tebal di atas fotografi berasap/berdebu; proyek Profihost memakai "a refined black-and-white visual language"; proyek lain memakai paletnya sendiri.
- Chrome portfolio netral dan tenang agar citra proyek membawa warna.
- Tidak ada warna lain yang tercatat; tidak ada gradien yang tercatat.

## 4. TIPOGRAFI
- Tidak ada nama font yang dipublikasikan oleh galeri maupun situs live — jangan karang nama font.
- Karakter yang teramati: satu display face besar dan percaya diri untuk hero quote dan judul proyek; satu sans netral untuk isi dan metadata; kontras ukuran sangat besar antara judul dan isi.
- Hero: wordmark raksasa "Tomasz Novak East" (satu kata, huruf kapital semua, sangat besar, per Fase 0).
- Judul proyek besar dan percaya diri; metadata proyek ("Year", "Creative Fields", "About") kecil dan polos.
- Berat font: tidak tercatat berat pastinya — jangan menebak heavy/bold; gunakan berat medium–bold yang wajar untuk display dan regular untuk isi, dan catat sebagai pendekatan di laporan verifikasi.
- Radius sudut: tidak tercatat. Bayangan: tidak tercatat. Divider: garis pemisah tipis antar blok (perkiraan dari struktur editorial).

## 5. LAYOUT UMUM
- Satu kolom vertikal, galeri karya yang di-scroll dari atas ke bawah; whitespace editorial yang lega; pacing editorial.
- Setiap studi kasus memakai blok berulang yang sama: judul proyek, "Year" + tahun, "Creative Fields" + daftar bidang, "About" + paragraf cerita first-person, dan strip media dengan counter "01 / 04".
- Konsistensi sangat tinggi: satu blok berulang dipakai sembilan kali; variasinya datang dari citra dan copy proyek.
- Lebar maksimum / padding sisi / jarak antar-section: tidak tercatat angka pastinya — lihat section 12.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah) — SINTESIS dari kedua sumber; urutan relatif bagian yang hanya ada di satu sumber dicatat di section 12:
1. Header / nav (Portfolio, About, TypoMonday Club, Online Course, Hire Me, Course Login)
2. Hero — wordmark raksasa "Tomasz Novak East" + quote + intro + "AVAILABLE FOR FREELANCE"
3. Services — "Services, Web Design, Interaction Design, E-Commerce, Visual Design, Product"
4. Case studies (9, terbaru dulu: 2025 → 2024 → 2023):
   Michael Bay Studios → Vast Space → NASCAR → Profihost → Bernie Leung → Lusis → Bleecker Street Media → Luxury Presence → Ocean Ramsey
5. Footer — tanpa heading kolom (teks + Reach Out / Linkedin / X / Instagram + koordinat)

About (/about) (atas ke bawah):
1. Header / nav (sama)
2. Heading "Bio" + paragraf pertama (verbatim, lihat 7.10)
3. Daftar klien (nama saja — urutan dan pengelompokan tidak tercatat)
4. Riwayat kerja (2020–Now, 2017–2020, 2013–2017)
5. Penghargaan (Awwwards, TheFWA, Behance)
6. Kontak email: hello@tomasznovakeast.example
7. Footer (isi footer halaman About TIDAK tercatat terpisah — lihat section 12; replika memakai footer homepage)

TypoMonday Club (/year/2026) (atas ke bawah):
1. Header / nav (sama)
2. Arsip poster tipografi mingguan — Week 153–181 (2026), tiap entri menyebut font-nya
3. Promo kursus berulang — "LEARN AWARD-WINNING WEB DESIGN & FINALLY START CHARGING HIGHER PRICES" / "Join My Online Course"
4. Footer — "TYPOMONDAY CLUB / Designed & Crafted with Love by Tomasz Novak East / ©2026 Tomasz Novak East. All rights reserved." / Imprint, Privacy Policy

## 7. PER SECTION
### 7.1 Header / nav
- Nav (per Fase 0): Portfolio (anchor homepage), About, TypoMonday Club, Online Course, Hire Me, Course Login.
- Logo/wordmark di header: TIDAK tercatat bentuk pastinya (apakah "Tomasz Novak East" teks atau wordmark "Tomasz Novak East") — lihat section 12. Replika memakai teks "Tomasz Novak East" sebagai wordmark header (pendekatan, ditandai di laporan).
- Perilaku header saat scroll (fixed? menyusut? hilang?) TIDAK tercatat — lihat section 12.
- Tidak ada: kolom pencarian, ikon keranjang/akun, pengalih bahasa, toggle gelap/terang di header.

### 7.2 Hero (homepage)
- Wordmark raksasa (verbatim, huruf kapital semua): "Tomasz Novak East"
- Quote besar (verbatim): "Great design turns information into experience"
- Intro (verbatim): "Award winning Germany-Based Multidisciplinary Designer, specializing in web design & interaction design."
- Status (verbatim): "AVAILABLE FOR FREELANCE"
- TIDAK ADA tombol di hero — tidak ada tombol CTA di hero yang tercatat di kedua sumber.
- Urutan relatif wordmark vs quote vs intro: Fase 0 menyebut wordmark "Tomasz Novak East" sebagai hero dengan quote dan intro; urutan persis tampilan (apakah wordmark di atas quote atau sebaliknya) TIDAK tercatat rinci — lihat section 12. Replika menempatkan wordmark di atas, lalu quote, lalu intro, lalu status.

### 7.3 Services (homepage)
- Baris layanan (verbatim, seperti tercatat di kedua sumber): "Services, Web Design, Interaction Design, E-Commerce, Visual Design, Product"
- Bentuk tampilan baris ini (list berjarak? chip? koma?) TIDAK terverifikasi — catatan Tole menyebutnya "comma-separated run" dari text fetch. Replika menampilkannya sebagai baris teks dengan label "Services" diikuti daftar layanan (bukan chip, bukan filter).

### 7.4 Case study — pola berulang (berlaku untuk kesembilan proyek)
- Anatomi tiap blok: judul proyek, "Year" + tahun, "Creative Fields" + daftar bidang, "About" + paragraf cerita first-person, strip media dengan counter "01 / 04".
- KONFLIK SUMBER — media strip: catatan Tole menyebut strip "4-image" dengan counter "01 / 04" (47 gambar di text fetch). Fase 0 menyebut 23 video di homepage, semuanya "Unable to play media" — isi TIDAK TERVERIFIKASI. Apakah strip itu gambar, video, atau campuran, dan bagaimana 23 video terdistribusi ke 9 proyek, TIDAK tercatat — lihat section 12. Build mengikuti Fase 0 untuk sifat media (video) dan Tole untuk counter "01 / 04"; tiap blok memakai placeholder media yang jujur (bukan isi video karangan).
- Urutan proyek: 2025 dulu, lalu 2024, lalu 2023 (terbaru dulu).

### 7.5 Michael Bay Studios — Year "2025", Creative Fields "Web Design, Interaction Design, Motion Design, User Experience"
- About (verbatim, dua paragraf):
  - "If I could design a website for anyone, it would be Michael Bay. His films shaped the way I think about rhythm, contrast, and visual energy. This is my take - cinematic, bold, unapologetic. So Michael, if you see this and would like to have this as your official site, hit me up."
  - "Here’s our concept for the webflow × contraHQ challenge. Heavy typography. Glitch. Pure energy. Development by jonasarleth"
- Strip media: counter "01 / 04". Visual yang dideskripsikan Tole: filmmaker image "with bold green text stating his name and descriptive text about his visionary filmmaking style" — teks hijau tebal itu TIDAK tercatat verbatim; jangan dikarang.
- Catatan visual: bold dan cinematic, teks display hijau tebal di atas fotografi dusty/smoky.

### 7.6 Vast Space — Year "2025", Creative Fields "Interaction Design, Motion Design"
- About (verbatim): "I designed an interactive roadmap experience for Vast Space that transforms complex information about space stations, missions, research, and hardware development into an intuitive and engaging journey. Designed for large touch displays and tablets, the experience combines immersive 3D visuals, motion-driven interactions, and clear information architecture to help users explore Vast’s vision for the future of commercial space habitation while making highly technical aerospace concepts accessible to a broader audience."
- Strip media: counter "01 / 04". Isi visual TIDAK tercatat rinci.

### 7.7 NASCAR — Year "2025", Creative Fields "Visual Design, Web Design, Interaction Design, Motion Design, 3D Rendering"
- About (verbatim): "As a lifelong NASCAR fan, I set out to reimagine the sport’s visual identity through a complete concept redesign spanning branding, web design, broadcast graphics, motion design, and a fully 3D-rendered launch trailer. The project challenged me to explore new creative disciplines, from designing immersive Apple Vision Pro experiences to developing a dynamic broadcast package for live events. At its core, the concept combines bold visuals, motion-driven storytelling, and immersive digital experiences to capture the speed, energy, and excitement that define NASCAR."
- Strip media: counter "01 / 04". Isi visual TIDAK tercatat rinci.

### 7.8 Profihost — Year "2024", Creative Fields "Web Design, Interaction Design, 3D Rendering"
- About (verbatim): "I partnered with Profihost to reimagine how hosting services are presented in the German market. Rather than relying on the aggressive sales tactics common throughout the industry, the goal was to create a premium brand experience built around trust, performance, and exceptional service. Through a refined black-and-white visual language, thoughtful UX, and high-end 3D renderings inspired by modern technology brands, the project positions Profihost as a sophisticated and trustworthy provider that stands apart from traditional hosting competitors."
- Strip media: counter "01 / 04". Visual: refined black-and-white, 3D render.

### 7.9 Bernie Leung — Year "2024", Creative Fields "Web Design, Interaction Design, Motion Design"
- About (verbatim): "Commissioned by Stitzlein Studio, I designed and developed the website for Bernie Leung, one of the Bay Area’s leading luxury real estate agents. The goal was to translate the studio’s elevated brand vision into a digital experience that reflects the same level of sophistication, attention to detail, and personalized service that defines Bernie’s work. Through refined typography, immersive imagery, subtle motion, and a carefully structured user experience, the website creates a premium online presence that feels timeless, elegant, and tailored to the luxury real estate market."
- Strip media: counter "01 / 04". Isi visual TIDAK tercatat rinci.

### 7.10 Lusis — Year "2024", Creative Fields "Web Design, Interaction Design, User Experience"
- About (verbatim): "Created in collaboration with Stitzlein Studio, Lusis is a bold healthcare technology brand designed to stand apart in a rapidly evolving diagnostic testing industry. As part of the design team, I contributed to the website experience, helping translate the brand’s vibrant visual identity into a modern and engaging digital platform. Through thoughtful layouts, strong visual storytelling, motion, and a carefully crafted user experience, the website positions Lusis as an innovative leader while making complex healthcare solutions approachable and easy to understand."
- Strip media: counter "01 / 04". Isi visual TIDAK tercatat rinci.

### 7.11 Bleecker Street Media — Year "2023", Creative Fields "Web Design, Interaction Design, User Experience, Motion Design"
- About (verbatim): "As a longtime admirer of Bleecker Street Media and its films, this project was an opportunity to create a digital experience that reflects the studio’s unique approach to storytelling. Rather than following the conventions of traditional movie studio websites, I focused on an editorial design language that combines elegant typography, generous whitespace, and cinematic interactions. Enhanced by motion design and film-inspired transitions, the experience aims to capture the sophistication, emotion, and craftsmanship that define the Bleecker Street brand."
- Strip media: counter "01 / 04". Isi visual TIDAK tercatat rinci.

### 7.12 Luxury Presence — Year "2023", Creative Fields "Interaction Design, Motion Design"
- About (verbatim): "Following a successful collaboration on the Jade Mills project, Luxury Presence invited me back to create a series of motion design pieces showcasing new platform features and tools. Working closely with the team, I developed storyboards and animations that transform complex product functionality into clear, engaging visual stories. The project included a fully animated feature walkthrough, looping product animations, and social media content designed to highlight the platform’s capabilities while making the user experience easy to understand and visually compelling."
- Strip media: counter "01" (seperti tercatat di Tole — bukan "01 / 04"). Isi visual TIDAK tercatat rinci.

### 7.13 Ocean Ramsey — Year "2023", Creative Fields "Web Design, User Experience, Interaction Design, Motion Design"
- About (verbatim): "Inspired by conservationist and free diver Ocean Ramsey, this self-initiated concept project was an opportunity to explore editorial web design, visual storytelling, and motion design in a new context. I designed a series of immersive pages covering marine conservation, training programs, courses, and e-commerce, combining elegant typography, rich imagery, and thoughtful layouts. To further enhance the experience, I incorporated subtle animations and transitions that reflect the fluidity and movement of the ocean, creating a calm yet engaging digital experience."
- Strip media: counter "01 / 04". Isi visual TIDAK tercatat rinci.

### 7.14 Footer (homepage)
- Tanpa heading kolom. Teks (verbatim, seperti tercatat di Fase 0):
  - "A multidisciplinary designer trusted by clients. Specialised in web design, interaction, and visual [design]"
  - "Available for freelance projects."
  - Tautan: "Reach Out", "Linkedin", "X", "Instagram" (URL tidak tercatat; ejaan "Linkedin" seperti tercatat di Fase 0)
  - Koordinat (verbatim): "N 12.59019° / W 52.14375°"
- Catatan: "[design]" adalah tanda bahwa ekstraksi Fase 0 terpotong di kata itu — kata lengkapnya TIDAK terverifikasi; jangan dilengkapi. Lihat section 12.
- Baris copyright homepage TIDAK tercatat — jangan dibuat.
- TIDAK ADA quote testimonial klien di homepage (terkonfirmasi Fase 0).

### 7.15 About (/about)
- Heading (verbatim): "Bio"
- Paragraf pertama (verbatim): "I'm a Hamburg-based, award-winning multidisciplinary designer with a deep passion for typography and extraordinary layouts. My work blends aesthetics with functionality, creating bold, striking, and immersive visual experiences."
- Paragraf lanjutan (bila ada) TIDAK tercatat — lihat section 12.
- Klien (nama saja, seperti tercatat di Fase 0; urutan/pengelompokan tidak tercatat): Nike, Recall.ai, AKQA, Geni AI, Honda, Audi, OTTO, Henessey, VW, Stitzlein Studio, ONTO, EA Games, Miles & More, Luxury Presence, UX&I, Deontay Wilder.
  - Ejaan "Henessey" seperti tercatat di Fase 0 — jangan "diperbaiki" menjadi "Hennessy".
- Riwayat kerja (verbatim):
  - "2020–Now" — Freelancer
  - "2017–2020" — Appico, Lead Designer
  - "2013–2017" — Appico, Designer
- Penghargaan (verbatim):
  - "Awwwards 2x Site of the Day"
  - "TheFWA 1x Site of the Day + 1x Mobile of the Day"
  - "Behance 8x Featured Projects"
- Email (verbatim): hello@tomasznovakeast.example
- Heading untuk section klien / riwayat kerja / penghargaan TIDAK tercatat — replika TIDAK mengarang heading ("Clients", "Work History", "Awards" tidak dipakai); ketiga daftar ditampilkan sebagai daftar polos di bawah Bio, tanpa heading tambahan.

### 7.16 TypoMonday Club (/year/2026)
- Arsip poster tipografi mingguan, Week 153–181 (2026) — 29 entri. Tiap entri menyebut font-nya.
- Entri yang font-nya TERCATAT verbatim:
  - Week 181 — "Aeonik"
  - Week 180 — "Minion Pro & NB International"
- Font untuk Week 153–179 TIDAK tercatat — lihat section 12; di replika tiap entri itu memakai penanda "[font not recorded]".
- Judul/teks tiap poster (selain font) TIDAK tercatat — jangan dikarang; tiap entri hanya menampilkan nomor week, tahun, dan font (atau penanda).
- Promo kursus berulang (verbatim):
  - "LEARN AWARD-WINNING WEB DESIGN & FINALLY START CHARGING HIGHER PRICES"
  - "Join My Online Course"
  - Frekuensi/posisi persis pengulangan TIDAK tercatat — replika menampilkan satu blok promo (lihat section 12).
- Footer halaman ini (verbatim):
  - "TYPOMONDAY CLUB"
  - "Designed & Crafted with Love by Tomasz Novak East"
  - "©2026 Tomasz Novak East. All rights reserved."
  - Tautan: "Imprint", "Privacy Policy" (URL tidak tercatat)
- Judul/heading halaman arsip TIDAK tercatat — jangan dikarang.

## 8. KOMPONEN & INTERAKSI
- Strip media proyek: counter "01 / 04" konsisten di tiap blok (kecuali Luxury Presence: "01"). Apakah strip itu carousel yang diklik, scroll horizontal, atau grid statis — TIDAK terverifikasi dari kedua sumber. Catatan Tole menyebut counter "mengimplikasikan carousel" — itu inferensi, bukan observasi. Di replika, strip ditampilkan sebagai deret placeholder statis dengan counter; TIDAK dibangun kontrol prev/next atau interaksi carousel (tidak terverifikasi).
- Video: 23 video di homepage, semuanya "Unable to play media" di browser Fase 0. Isi video TIDAK TERVERIFIKASI. Di replika tiap strip memakai placeholder video yang jujur berlabel "Video — content not verified" (bukan isi video karangan, bukan thumbnail karangan).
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
- Hover: "project titles shift very slightly on hover" — rekomendasi generation prompt Tole, BUKAN observasi. Tidak dibangun sebagai perilaku yang diklaim terverifikasi.
- Filter tahun/bidang di atas daftar karya: DIREKOMENDASIKAN generation prompt Tole sebagai "fix" audit — BUKAN elemen situs asli. TIDAK dibangun.
- State komponen: empty/no-data, loading, error, hover, aktif — TIDAK tercatat di kedua sumber, kecuali state error video ("Unable to play media") di browser Fase 0.
- Loader/preloader: tidak disebutkan di kedua sumber sebagai elemen yang teramati; yang teramati adalah halaman kosong ~8–10 detik sebelum ter-render (Fase 0) — itu kondisi render, bukan loader yang terverifikasi. Jangan membangun layar loader karangan.
- Pagination / "load more" / infinite scroll: tidak tercatat.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di halaman yang direplikasi.
- Satu-satunya alur: navigasi — klik tautan nav → halaman terkait (Home, About, TypoMonday Club); klik "Course Login" → halaman login (tidak dimasuki, tidak dibangun); klik tautan footer → Reach Out / Linkedin / X / Instagram (URL tidak tercatat).
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (text fetch Tole + browser Fase 0). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop.
- Replika memakai fallback responsif dasar (media query: wordmark mengecil, kolom ditumpuk) — layout ini ASUMSI, bukan hasil observasi; dicatat sebagai perbedaan di laporan verifikasi.

## 11. YANG TIDAK ADA
- Tidak ada tombol CTA di hero (hanya teks "AVAILABLE FOR FREELANCE"); satu-satunya rute kontak yang tercatat adalah email hello@tomasznovakeast.example di halaman About dan tautan "Reach Out" di footer (URL tidak tercatat).
- Tidak ada quote testimonial klien di homepage (terkonfirmasi Fase 0).
- Tidak ada form, kolom pencarian, keranjang, checkout, popup, modal, atau banner cookie yang teramati di halaman yang direplikasi.
- Tidak ada newsletter signup yang teramati.
- Tidak ada pengalih bahasa; tidak ada toggle gelap/terang (terkonfirmasi Fase 0).
- Tidak ada filter tahun/bidang di atas daftar karya (rekomendasi audit format lama Tole — BUKAN situs asli).
- Tidak ada closing contact section "Let's work together" (rekomendasi generation prompt Tole — BUKAN situs asli; jangan dibangun).
- Tidak ada footer dengan wordmark + nav + copyright di homepage (rekomendasi generation prompt Tole — footer asli homepage adalah blok tanpa heading kolom seperti di 7.14).
- Catatan format lama Tole (bagian "IMPROVEMENT RECOMMENDATIONS" dan "GENERATION PROMPT" di prompt.md) merekomendasikan MENAMBAH closing contact section, footer, filter, chip layanan, dan kontrol carousel — itu instruksi format audit lama, BUKAN situs asli. Aturan Moy melarang menambah/mengubah: replika TIDAK menambahkan elemen-elemen itu. Penyimpangan sadar dari generation prompt Tole ini dicatat di laporan verifikasi.

## 12. YANG BELUM PASTI
- KONFLIK MEDIA STRIP (paling penting): catatan Tole menyebut strip "4-image" dengan counter "01 / 04" (47 gambar di text fetch). Fase 0 (browser live, 22 Nov 21:20–21:30 WIB) menyebut 23 video di homepage, semuanya "Unable to play media". Apakah strip itu gambar, video, atau campuran; bagaimana 23 video terdistribusi ke 9 proyek (9 × 4 = 36 slot vs 23 video); dan apa isi tiap video — SEMUANYA TIDAK TERVERIFIKASI. Build mengikuti Fase 0 untuk sifat media (video, isi tak terverifikasi) dan Tole untuk counter "01 / 04"; placeholder jujur dipakai. Perlu observasi ulang dengan video yang bisa diputar.
- KONFLIK NAV: Tole menyatakan nav "tidak terverifikasi" dan menyarankan "Work / About / Contact". Fase 0 mengamati Portfolio / About / TypoMonday Club / Online Course / Hire Me / Course Login. Build mengikuti Fase 0 (observasi browser live).
- KONFLIK ARSITEKTUR: Tole merekomendasikan rebuild sebagai "one single-page site" dan menyatakan tidak ada footer di fetched text. Fase 0 membuktikan situs ini multi-page dengan footer. Build mengikuti Fase 0 (multi-page + footer).
- Footer homepage: kata terakhir "visual [design]" terpotong di ekstraksi Fase 0 — kata lengkapnya tidak terverifikasi; jangan dilengkapi.
- Bentuk wordmark/logo di header: tidak tercatat (teks "Tomasz Novak East" vs wordmark "Tomasz Novak East").
- Urutan persis tampilan hero (wordmark vs quote vs intro) dan posisi "AVAILABLE FOR FREELANCE": tidak tercatat rinci.
- Bentuk tampilan baris Services (koma? list? chip?): tidak terverifikasi — text fetch hanya memberi koma.
- URL: Online Course, Hire Me, Course Login, Reach Out, Linkedin, X, Instagram, Imprint, Privacy Policy — tidak tercatat.
- Isi halaman Online Course, Hire Me, Course Login, Imprint, Privacy Policy: tidak tercatat; tidak dibangun pada pass ini.
- Paragraf lanjutan halaman About (setelah paragraf pertama Bio): tidak tercatat.
- Heading section di halaman About (klien / riwayat kerja / penghargaan): tidak tercatat; urutan relatif ketiga daftar itu juga tidak tercatat — penempatan di replika mengikuti urutan tercantum di Fase 0.
- Footer halaman About: isi tidak tercatat terpisah; replika memakai footer homepage (pendekatan).
- TypoMonday Club: font Week 153–179 tidak tercatat; judul/teks tiap poster tidak tercatat; heading halaman arsip tidak tercatat; frekuensi/posisi pengulangan promo kursus tidak tercatat; apakah ada navigasi tahun lain (mis. /year/2025) tidak tercatat.
- Teks display hijau tebal pada gambar Michael Bay ("bold green text stating his name…") tidak tercatat verbatim.
- Isi visual tiap strip media (selain deskripsi umum Michael Bay dan Profihost) tidak tercatat.
- Perilaku strip media (carousel vs scroll vs statis), hover, animasi reveal, dan animasi hero: tidak terverifikasi.
- KONFLIK §11 vs batch 12 (23 Nov 2026): §11 menyatakan tidak ada popup/modal yang teramati, tetapi inspeksi batch 12 memverifikasi pill hitam "MENU" fixed di tengah bawah yang membuka dialog vertikal hitam ("PORTFOLIO", "ABOUT", "TYPOMONDAY CLUB", "ONLINE COURSE", "HIRE ME"). Build saat ini tidak punya pill MENU/dialog ini — perlu perbaikan build.
- Waktu render awal: Fase 0 mencatat ~8–10 detik, batch 12 mencatat ~5 detik — variasi kondisi load, bukan konflik; keduanya terdokumentasi di §8A baris 1.
- Perilaku header saat scroll: tidak tercatat.
- Lebar maksimum, padding sisi, jarak antar-section, radius, bayangan: tidak tercatat angkanya.
- Semua nilai hex: perkiraan visual dari deskripsi "tema abu terang" — bukan dari stylesheet; nama font tidak ada yang dipublikasikan.
- Layout tablet/mobile: belum terverifikasi.
- Loader/preloader: tidak terverifikasi apakah ada (hanya kondisi render kosong ~8–10 detik yang teramati).
- Judul halaman (title tag): tidak tercatat di kedua sumber.
- Halaman di balik login (Course Login): isi tidak teramati, tidak dibangun.
- Foto/gambar/video berhak cipta: tidak bisa disalin mentah — replika memakai placeholder dan stand-in gradien netral, dicatat sebagai perbedaan di laporan verifikasi.
- Galeri Lapa Ninja (Mar 2025) vs live site saat ini: live site sudah berubah; spesifikasi mengikuti live site 22 Nov 2026.
