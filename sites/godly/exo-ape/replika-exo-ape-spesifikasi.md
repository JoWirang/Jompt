# SPESIFIKASI REPLIKA — Axis Collective House (axiscollectivehouse.example)
# URL: https://axiscollectivehouse.example
# JENIS SITUS: Portfolio / company profile (studio desain digital global, Roermond, Belanda)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch live site + konten terindeks
# pencarian untuk /studio dan halaman case). Fase 0: 22 Nov 2026, 21:20–21:44 WIB (browser, live)
# Catatan: TIDAK ADA hex atau nama font yang dipublikasikan situs ini atau Godly — semua hex
# di bawah ini adalah PERKIRAAN VISUAL dari deskripsi, ditandai di tiap tempat muncul.
# Ukuran headline hero (144–250 px) adalah perkiraan ANALISIS PIHAK KETIGA, bukan dari situs.
# Sumber: ~/workspace/handoff-tole-98-sites/godly/16-exo-ape/prompt.md (catatan Fase 1 Tole)
# dan ~/workspace/replika-website-tole/godly-fase-0-batch2-2026-11-22.md (Fase 0, bagian 5).
# PENTING: generation prompt format lama Tole (di akhir prompt.md) memerintahkan situs SATU
# HALAMAN yang menggabungkan konten Studio ke homepage, plus menambah caption/ringkasan
# showreel, scrim kontras, dan custom cursor sebagai "perbaikan" audit. Itu instruksi format
# lama, BUKAN situs asli. Aturan Moy menang: situs ini MULTI-PAGE, konten Studio tetap di
# /studio/, dan tidak ada elemen tambahan. Penyimpangan sadar ini dicatat di section 11/12
# dan di laporan verifikasi.

---

## 1. IDENTITAS
- Nama situs: Axis Collective House
- URL: https://axiscollectivehouse.example
- JENIS SITUS: Portfolio / company profile — studio desain digital global di Roermond, Belanda; memposisikan diri di persimpangan desain, teknologi, dan motion, untuk "experience-driven brands — from hospitality and fashion to entertainment" (Codrops, per catatan Tole).
- Judul halaman (title tag): tidak tercatat di kedua sumber — lihat section 12.
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026; Fase 0: 22 Nov 2026, 21:20–21:44 WIB.
- Sumber observasi: catatan Fase 1 Tole ditulis dari text/DOM fetch live site (bukan screenshot visual) ditambah konten terindeks pencarian untuk /studio dan halaman case (Columbia Pictures, Ottografie, Amaterasu) serta profil Codrops (Feb 2026); Fase 0 dari pembukaan live site di browser (homepage, /work/, /studio/).
- Pengakuan di situs (per catatan Tole): Awwwards x50, The FWA x10, CSSDA x8, Behance x26.
- Stack (per catatan Tole, dari write-up case Studio D — BUKAN terverifikasi untuk axiscollectivehouse.example sendiri): client builds memakai Vue/Nuxt dengan static build di Vercel; stack situs axiscollectivehouse.example sendiri tidak terverifikasi.

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page), bukan satu halaman. Homepage: https://axiscollectivehouse.example
- Nav minimal (terverifikasi di Fase 0, browser): Work, Studio, News, Contact + Menu.
- Halaman utama + URL:
  - Homepage: https://axiscollectivehouse.example (/)
  - Work: https://axiscollectivehouse.example
  - Studio: https://axiscollectivehouse.example
  - News: tertaut dari nav/footer (URL persis tidak tercatat — lihat section 12)
  - Contact: tertaut dari nav/footer (URL persis tidak tercatat — lihat section 12)
  - Halaman case individual di bawah /work/ (URL persis tidak tercatat — lihat section 12): Columbia Pictures ("100 Years Columbia Pictures"), Ottografie, Amaterasu, Cambium, Fluid Glass (proyek 01/14 di halaman Work).
- Halaman login/paywall: tidak ada yang teramati. Tanpa login/paywall.
- Urutan replikasi (per Fase 0): homepage, Work, Studio. Pada pass ini yang dibangun: homepage (exo-ape/index.html), Work (exo-ape/work/index.html), Studio (exo-ape/studio/index.html), empat halaman case yang isinya tercatat (Columbia Pictures, Ottografie, Amaterasu, Cambium — sebagai file di bawah exo-ape/work/), serta News dan Contact sebagai kerangka (isi tidak tercatat — lihat section 12).
- Sifat konten: sebagian besar STATIS (portfolio), dengan video/animasi berat dan showreel dengan audio. Showreel di-host di Vimeo (per catatan Tole). Tidak ada live data (harga, stok, feed) yang teramati. Tidak ada peta atau konten 3D yang teramati. Bahasa: Inggris saja seperti teramati. Tema: GELAP, tidak ada toggle terang/gelap yang teramati.

## 3. PALET WARNA (SEMUA hex di bawah ini adalah PERKIRAAN VISUAL — tidak ada hex yang dipublikasikan situs atau Godly)
- Canvas: gelap, nyaris hitam — perkiraan visual #0d0d0f (dipakai untuk latar body).
- Panel/permukaan: charcoal sedikit lebih terang — perkiraan visual #161618.
- Garis pemisah: abu sangat gelap — perkiraan visual #26262a.
- Teks headline: putih — perkiraan visual #f5f5f2.
- Teks sekunder: abu terang — perkiraan visual #c9c9c7.
- Teks muted/label kecil: abu menengah — perkiraan visual #9a9a9a.
- Aksen: TIDAK ADA warna aksen. Palet efektif adalah fotografi + tipe putih di atas imagery gelap; tidak ada tombol berisi (filled button) di mana pun (per catatan Tole dan analisis pihak ketiga).
- Foto hero (deskripsi pihak ketiga, bukan observasi langsung): full-bleed cinematic photo — Venice at blue hour — dengan headline putih besar di atasnya. Deskripsi ini DILAPORKAN PIHAK KETIGA, bukan terverifikasi live di Fase 0 (video tidak terputar saat Fase 0 — lihat section 12).
- Tidak ada warna lain yang tercatat; jangan tambah warna merek apa pun.

## 4. TIPOGRAFI
- Satu keluarga neo-grotesque sans di seluruh situs (nama font TIDAK dipublikasikan — jangan karang nama font; pakai system grotesque stack).
- Display/headline: sangat besar, tight line-height, negative tracking, bisa menjorok keluar tepi halaman. Analisis pihak ketiga memperkirakan headline hero sekitar 144–250 px — nilai ini DILAPORKAN PIHAK KETIGA (perkiraan), bukan dari situs.
- Berat font: TIDAK TERCATAT berat pastinya — jangan dibuat extra-bold; pakai medium (500) untuk headline agar kata tidak pecah.
- Label section: kecil, uppercase, letterspaced ("Work", "Work in motion", "In the media").
- Body copy: kecil, polos, tertahan (restrained); satu–dua kalimat per section.
- Radius sudut: tidak tercatat. Bayangan: tidak tercatat. Divider: garis pemisah tipis antar-section (perkiraan visual).

## 5. LAYOUT UMUM
- Full-bleed photography mendominasi layar pertama; tipe display putih kolosal diletakkan langsung di atas imagery.
- Pola berulang yang konsisten di semua halaman: label kecil uppercase + headline raksasa + body copy polos (per catatan Tole).
- Halaman case memakai satu template tetap: judul + sub-judul, Objective, Solution (dengan sub-heading seperti "Dynamic UI", "Performance in every frame"), blok kutipan klien dengan nama dan peran.
- Halaman Studio menambah prinsip bernomor ("01 …") dan daftar penghargaan.
- Konsistensi sangat tinggi: satu keluarga tipe, tanpa warna aksen, tanpa tombol berisi; fotografi adalah satu-satunya "warna".
- Lebar maksimum konten / padding sisi / jarak antar-section: TIDAK TERCATAT angka pastinya — replika memakai padding sisi lega dan ritme vertikal longgar sebagai pendekatan (lihat section 12).

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah) — mengikuti audit Tole §3 (top-to-bottom, as fetched):
1. Header / nav (wordmark "Axis Collective House", Work, Studio, News, Contact, Menu)
2. Hero — headline "Digital Design Experience" + dua baris sub/intro + visual featured-projects (showreel area)
3. Work — heading "Work" + copy + grid case + "Browse all work"
4. Work in motion — heading "Work in motion" + "Play Reel" + copy headphone
5. In the media — heading "In the media" + sub-heading "Spread the News" + copy + "Browse all news"
6. Footer — satu daftar (Work, Studio, News, Contact) + sosial + alamat + email + telepon
- KONFLIK URUTAN (lihat section 12): generation prompt format lama Tole menempatkan blok "Work in motion" langsung setelah hero (sebelum Work). Build mengikuti audit §3 (Work sebelum Work in motion).

Halaman Work (/work/):
1. Header / nav (sama)
2. Heading "Work" + grid 14 proyek (01/14 … 14/14)
3. Footer (sama)

Halaman Studio (/studio/):
1. Header / nav (sama)
2. Intro Studio (kalimat terpotong — lihat 7.9)
3. Partners — tiga sektor
4. How we work — prinsip bernomor
5. What we believe — "Data Informs, — Emotion Converts"
6. The Apes — "Design & Technology Enthusiasts"
7. Recognition — "Awards & Publications"
8. Footer (sama)

Halaman case (template tetap): judul + sub-judul → Objective → Solution → kutipan klien (nama + peran).
Halaman News dan Contact: isi TIDAK tercatat (kerangka pada pass ini).

## 7. PER SECTION
### 7.1 Header / nav (semua halaman)
- Kiri: wordmark "Axis Collective House". Bentuk persis wordmark (teks vs mark grafis) TIDAK TERCATAT — lihat section 12.
- Tengah/kanan: empat tautan teks — Work, Studio, News, Contact — ditambah tombol/teks "Menu" (terverifikasi Fase 0). Isi/perilaku overlay "Menu" TIDAK TERCATAT — lihat section 12.
- Tidak ada: kolom pencarian, ikon keranjang/akun, pengalih bahasa, toggle gelap/terang, tombol CTA di header.
- Perilaku header saat scroll (fixed? menyusut? hilang?) TIDAK TERCATAT — lihat section 12.
- Catatan: catatan Fase 1 Tole TIDAK memverifikasi label nav (text fetch tidak mengembalikan label nav home) — label nav di atas berasal dari Fase 0 (browser live).

### 7.2 Hero (homepage)
- Headline (verbatim, mengikuti Fase 0 — observasi browser live; text fetch Tole TIDAK mengembalikan teks headline hero): "Digital Design Experience"
- Baris sub/intro di hero (verbatim, Fase 0):
  - "We create digital experiences that merge art, design and technology."
  - "We are Axis Collective House, a digital design studio in the Netherlands, turning ambitious visions into delightful digital experiences."
  - Penempatan persis kedua baris di dalam hero (subhead vs paragraf intro) TIDAK TERCATAT — keduanya ditampilkan di blok hero (lihat section 12).
- Visual: full-bleed photography (deskripsi pihak ketiga: Venice at blue hour — TIDAK terverifikasi live). Di replika diganti stand-in gradien gelap bernuansa blue-hour dan dicatat sebagai perbedaan di laporan verifikasi.
- TIDAK ADA tombol di hero — tidak ada tombol CTA di bawah teks hero (yang tercatat hanya "Browse all work" di section Work dan "Play Reel" di section Work in motion).
- TIDAK ADA label/eyebrow tambahan di hero yang tercatat.

### 7.3 Work (homepage)
- Heading (verbatim): "Work"
- Copy (verbatim): "Highlights of cases that we passionately built with forward-thinking clients and friends over the years."
- CTA teks (verbatim): "Browse all work" (text link, bukan tombol berisi).
- Grid case di homepage: judul case yang tampil di grid homepage TIDAK TERCATAT — lihat section 12. Di replika hanya penanda.
- Pola kartu: case cards dalam grid Work (per catatan Tole §4). Penempatan judul (di atas vs di bawah gambar) TIDAK TERCATAT — replika menaruh judul di bawah blok gambar stand-in dan menandainya sebagai pendekatan (lihat section 12).

### 7.4 Work in motion (homepage)
- Heading (verbatim): "Work in motion"
- CTA teks (verbatim): "Play Reel" (text link; reel di-host di Vimeo per catatan Tole).
- Copy (verbatim): "Our work is best experienced in motion. Don't forget to put on your headphones."
- Showreel: video TIDAK TERPUTAR saat Fase 0 — isi showreel TIDAK TERCATAT dan TIDAK BOLEH dikarang. Di replika, blok video adalah penanda (placeholder) — bukan cuplikan isi reel.
- TIDAK ADA caption atau ringkasan teks reel di samping player — generation prompt lama Tole merekomendasikan menambahkannya sebagai "perbaikan" audit; itu BUKAN elemen situs asli dan TIDAK dibangun (lihat section 11).

### 7.5 In the media (homepage)
- Heading (verbatim): "In the media"
- Sub-heading (verbatim): "Spread the News"
- Copy (verbatim): "Find out more about our work on these leading design and technology platforms."
- CTA teks (verbatim): "Browse all news" (text link).
- Daftar platform/media persisnya TIDAK TERCATAT — lihat section 12. Di replika hanya penanda.

### 7.6 Footer (semua halaman)
- Bentuk: TANPA kolom — satu daftar tautan: Work, Studio, News, Contact (terverifikasi Fase 0).
- Sosial (verbatim, urutan seperti tercantum Fase 0): Behance, Dribbble, LinkedIn, Instagram.
- Alamat (verbatim): "Willem II Singel 8, 6041 HS Roermond, Netherlands"
- Email (verbatim): hello@axiscollectivehouse.example
- Telepon (verbatim): +31 772 086 200
- Baris copyright / kredit: TIDAK TERCATAT — jangan dibuat (lihat section 12).
- KONFLIK SUMBER (lihat section 12): catatan Tole §9 menyatakan footer homepage hanya menampilkan email dan telepon ("no visible address, social links, or inquiry form on the home page"). Fase 0 (browser live) mengamati alamat + keempat sosial di footer. Build mengikuti Fase 0.

### 7.7 Halaman Work (/work/)
- Heading (verbatim): "Work"
- Grid 14 proyek. Proyek pertama (verbatim): "Fluid Glass — Bespoke Glass Systems" (01/14).
- Judul/sub-judul proyek 02/14 sampai 14/14 TIDAK TERCATAT — lihat section 12. Di replika hanya penanda bernomor.
- Empat halaman case yang isinya tercatat (Columbia Pictures, Ottografie, Amaterasu, Cambium) ADA sebagai halaman, tetapi posisi/nomor grid mereka di halaman Work TIDAK TERCATAT — karena itu mereka TIDAK ditautkan dari slot grid tertentu (lihat section 12).

### 7.8 Halaman case — template + isi tercatat
Template (per catatan Tole): judul + sub-judul, Objective, Solution (dengan sub-heading), blok kutipan klien (nama + peran).
#### 7.8.1 Columbia Pictures — "100 Years Columbia Pictures"
- Sub-judul (verbatim): "Celebrating a Century of Cinema"
- Objective (verbatim): "For a century, Columbia Pictures has brought drama, suspense, laughter, and love to the big screen."
- Solution — kuis interaktif (verbatim): "we guide users on an interactive journey through Columbia Pictures' collection of film titles and TV shows" — 8 interactive questions per run, diakhiri "a personalized, one-of-a-kind shareable asset that highlights the visitors' favorite three titles within their favorite genre".
- Kutipan klien: TIDAK TERCATAT untuk case ini (lihat section 12).
#### 7.8.2 Ottografie
- Sub-judul (verbatim): "Seamless Photographic Journey"
- Baris (verbatim): "Less interface, more photography"
- Sub-heading "Dynamic UI" (verbatim): "A single, dynamic UI element powers the experience, intelligently adapting its appearance based on page content and interactions." — di galeri, elemen itu "transforms into a quick and easy-to-use zoom tool".
- Fotografi case: Otto van den Toorn (per catatan Tole).
- Kutipan klien dari Otto van den Toorn, Photographer — TEKS KUTIPAN TIDAK TERCATAT (lihat section 12).
- Objective/Solution dengan heading persis TIDAK TERCATAT terpisah untuk case ini — lihat section 12.
#### 7.8.3 Amaterasu
- Sub-judul (verbatim): "Frontier Health Innovation"
- Baris (verbatim): "A story in every pixel"
- Pengalaman (verbatim, dengan catatan bentuk kata kerja di section 12): "unravels the complexities of Aleph, their first quantum algorithm prototype" — dengan "an immersive audio landscape".
- Sub-heading "Performance in every frame" — "Optimization" (verbatim, elipsis seperti tercatat): "Our WebGL implementation ensures a smooth, immersive experience across all devices by adapting to each one's capabilities… compressed textures and optimized shaders… prevent GPU strain"
- Kutipan founder dari David Gundisch, Founder — Amaterasu — TEKS KUTIPAN TIDAK TERCATAT (lihat section 12).
#### 7.8.4 Cambium
- Sub-judul (verbatim): "Pioneering Sustainable Solutions"
- Isi Objective/Solution/kutipan TIDAK TERCATAT — lihat section 12.
#### 7.8.5 Fluid Glass
- Hanya tercatat sebagai proyek 01/14 di halaman Work: "Fluid Glass — Bespoke Glass Systems". Isi halaman case-nya TIDAK TERCATAT — tidak dibangun sebagai halaman case pada pass ini.

### 7.9 Halaman Studio (/studio/)
- Intro halaman (verbatim, TERPOTONG seperti ditampilkan di Fase 0 — JANGAN dilengkapi): "We explore and push the boundaries of digital for brands and businesses that strive to enhance peopl…"
- Heading halaman "Studio" mengikuti label nav; teks heading persis di halaman TIDAK TERCATAT terpisah — lihat section 12.
- Partners — copy (verbatim): "We partner with brands and businesses that create exceptional experiences where people live, work and unwind."
  - Tiga sektor (verbatim): "Interior Design & Furniture", "Architecture & Real Estate", "Hospitality, Travel & Tourism".
- How we work — copy (verbatim): "We believe that all good things are achieved by those who are willing to put in passion, courage and craftsmanship."
  - Prinsip "01 Elevating sophistication across all senses" (verbatim): "We ensure that the high standards and sophistication of your product are experienced by all senses while blurring the lines between the physical and the digital world. We go deep into details to provide a holistic experience that leaves a lasting impression on your customers and fits seamlessly into your existing ecosystem."
  - Prinsip lain: HANYA fragmen kata yang tercatat (parafrase Tole, wording lengkap terpotong di sumber) — JANGAN disajikan sebagai teks verbatim lengkap:
    - intuition — "the most advanced technology we have"
    - curiosity — "our most powerful tool"
    - "compassion and honesty in our day-to-day communications"
    - "people value feeling more than information"
    - "simplicity and elegance… the perfect blend of form and function that focuses on the essentials and leaves behind the frivolous"
    - "push boundaries and exceed expectations… award-winning digital experiences"
    - Nomor/judul prinsip-prinsip ini TIDAK TERCATAT.
- What we believe — headline (verbatim): "Data Informs, — Emotion Converts" (koma dan em-dash seperti tercatat).
  - Copy (verbatim): "We believe that the most effective outcomes are achieved when data-driven insights are used to inspire emotive experiences."
  - Copy (verbatim): "Our approach is informed by insight and research, but at the end of the day, we focus on making people feel."
- The Apes — sub-heading (verbatim): "Design & Technology Enthusiasts"
  - Copy (verbatim): "We are a team* of like-minded design enthusiasts and tech aficionados that explore the digital frontier with grit and dedication. Intrigued by beauty, fascinated by technology and fuelled with an everlasting devotion to digital craftsmanship and meaningful aesthetics."
  - Footnote (verbatim): "*We believe in a fluid team approach that allows us to bring together the best designers, developers and agencies in the world in order to serve the needs of today's clients."
- Recognition — sub-heading (verbatim): "Awards & Publications"
  - Daftar (verbatim):
    - "Ottografie — Best Navigation Structure '26 — The Webby Awards"
    - "Ottografie — Gold Lovie Award '25 — Lovie Awards"
    - "Ali Ali — Site of the Month — Awwwards"
    - "Awwwards x50"
    - "The FWA x10"
    - "CSSDA x8"
    - "Behance x26"
  - Urutan/gaya tampilan daftar penghargaan TIDAK TERCATAT rinci — replika menampilkannya sebagai daftar polos (lihat section 12).

### 7.10 Halaman News dan Contact
- Isi TIDAK TERCATAT di kedua sumber. Pada pass ini dibangun sebagai kerangka (header/footer yang sama + penanda). Judul halaman mengikuti label nav ("News", "Contact").
- Kontak yang TERCATAT (email, telepon, alamat) sudah ada di footer semua halaman — jangan mengarang isi tambahan di halaman Contact.

## 8. KOMPONEN & INTERAKSI
- Text-link CTA: "Browse all work", "Play Reel", "Browse all news" — teks polos, tanpa fill, tanpa tombol berisi.
- Case cards di grid Work: kartu berisi gambar + judul + sub-judul (pola umum per catatan Tole §4). Penempatan judul dan perilaku hover TIDAK TERCATAT — replika menampilkan kartu statis; zoom gambar saat hover TIDAK dibangun karena tidak teramati.
- Showreel player ("Play Reel"): video Vimeo (klaim Tole — sumber video belum terverifikasi); pilot 22 Nov mengamati klik "Play Reel" membuka modal fullscreen hitam dan showreel TERPUTAR (slider 0→77,5 dalam ~5 dtk). Di replika hanya blok penanda + teks keadaan yang tercatat — perilaku play TIDAK direplikasi sebagai pemutar berfungsi (kandidat perbaikan build, lihat §8A baris 7 dan §12).
- Menu overlay: pilot 22 Nov mengamati overlay hitam fullscreen dengan tautan besar Work/Studio/News/Contact + sosial + gambar kiri (stagger slide-up diduga). Di replika, "Menu" membuka overlay sederhana berisi keempat tautan nav yang sama + kontak footer (semua konten tercatat) — perilaku ini adalah pendekatan dan ditandai sebagai unverified (lihat section 12 dan laporan verifikasi).
- Custom cursor / animasi (filter Godly: animation, custom-cursor): pilot 22 Nov MENGAMATI custom cursor — disc abu-abu translusen ~115 px dengan lag dan label Scroll/View/Play/Close (lihat §8A baris 1). TIDAK DIBANGUN di replika — lihat section 12.
- Animasi entrance/scroll-triggered: hero pinned + H1 baris-per-baris dan reveal proyek kini TERCATAT (pilot 22 Nov, §8A baris 2–3); entrance section di luar hero TIDAK TERCATAT rinci. Replika tidak membangun animasi huruf-per-huruf atau reveal yang tidak teramati; teks ditampilkan dalam keadaan akhir yang bisa dibaca.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 10 gerakan. Belum teramati: 4 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Custom cursor (lerped, berlabel) | mouse / hover | Disc abu-abu translusen ~115 px mengikuti pointer dengan lag terlihat (pointer di tepi kiri atas disc, ~45 px dari pusat); label di dalam disc berubah menurut konteks: "Scroll" di atas hero, "View" (disc gelap) di atas proyek, "Play" di atas reel, "Close" di atas reel yang terbuka | tidak tercatat | Terverifikasi (sumber: inspeksi animasi pilot 22 Nov 2026, §4.4) |
| 2 | Hero pinned + H1 scroll-reveal baris-per-baris | scroll | Hero (Venice) tetap pinned sementara H1 raksasa naik melewati viewport baris-per-baris: "Digital" → "Digital Design" → "Experience"; paragraf intro "We help experience-driven companies thrive…" fade/slide-in; tautan footer Work/Studio/News/Contact muncul kanan bawah | scroll-linked (~440 px per 0,5 halaman scroll); easing tidak tercatat | Terverifikasi (sumber: inspeksi animasi pilot 22 Nov 2026, §4.2) |
| 3 | Project image reveal + expand saat hover | scroll / hover | Saat scroll, gambar proyek reveal di dalam frame hitam (inset lalu mengisi frame); saat hover gambar meluas mengisi kolom edge-to-edge dan kursor menjadi disc gelap "View"; grid dua kolom staggered dengan offset parallax berbeda | tidak tercatat | Terverifikasi (sumber: inspeksi animasi pilot 22 Nov 2026, §4.5) |
| 4 | Huruf headline beranimasi masuk saat load | load | Klaim huruf-per-huruf saat load TIDAK teramati; yang teramati adalah H1 naik baris-per-baris saat scroll (baris 2) | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 5 | Toggle gelap/terang | klik | Tidak ada toggle gelap/terang; tema gelap | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset) |
| 6 | Video/animasi berat (sifat umum situs) | auto | Fase 0: portfolio statis dengan video/animasi berat dan showreel dengan audio; rincian gerak kini sebagian tercatat (baris 1, 2, 3, 7, 9, 11, 12, 13) | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset) |
| 7 | Showreel "Play Reel" diputar on-demand | klik | Klik "Play Reel" membuka modal video fullscreen hitam; showreel terputar (frame beton vs langit, kamera pan); slider progres 0→77,5 dalam ~5 dtk; kontrol Pause/Mute ada di DOM tapi tidak terlihat di stills (diduga fade-in saat mouse bergerak) | slider 0→77,5 dalam ~5 dtk; easing tidak tercatat | Terverifikasi (sumber: inspeksi animasi pilot 22 Nov 2026, §4.6) |
| 8 | Animasi entrance/scroll-triggered (di luar hero) | scroll | Entrance tiap section di luar hero (Work, Work in motion, In the media, footer) TIDAK teramati rinci | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati entrance tiap section di luar hero saat load dan scroll |
| 9 | Loader/preloader | load | Layar hitam + logo ape putih (dengan sparkle) di tengah ~6 dtk, lalu curtain hitam terangkat/memudar dan hero (Venice) terungkap | ~6 dtk layar hitam sebelum lift; durasi lift/easing tidak tercatat | Terverifikasi (sumber: inspeksi animasi pilot 22 Nov 2026, §4.1) |
| 10 | Perilaku header saat scroll | scroll | Tidak diketahui apakah header fixed, menyusut, atau hilang saat scroll | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll homepage dan amati header |
| 11 | Hero video motion (perahu) | auto | Perahu/gondola melintasi air kanan bawah dengan motion blur antar stills; langit/kubah identik di stills berjarak 5 dtk — hero adalah video lambat atau still dengan layer perahu bergerak | tidak tercatat | Terverifikasi (sumber: inspeksi animasi pilot 22 Nov 2026, §4.3; hanya perahu yang teramati bergerak) |
| 12 | Reel poster video (loop) | auto | Di balik teks raksasa "Play Reel", video poster berputar loop (frame berubah: potret berbaju zirah, kerah ruff) | tidak tercatat | Terverifikasi (sumber: inspeksi animasi pilot 22 Nov 2026, §4.7) |
| 13 | Full-screen menu | klik | Klik "open menu": overlay hitam terbuka seketika di still; tautan putih besar Work / Studio / News / Contact, tautan sosial di bawah (Behance, Dribbble, Linkedin, Instagram — bagian bawah sedikit terpotong/staggered, diduga slide-up staggered); gambar di kiri; Close kembali ke halaman | tidak tercatat | Terverifikasi (sumber: inspeksi animasi pilot 22 Nov 2026, §4.8; stagger slide-up diduga, belum terukur) |
| 14 | Smooth-scroll | scroll | Scroll terasa melambat/ease (langkah scroll bergerak kurang dari yang diminta); library smooth-scroll TIDAK teridentifikasi di kode | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: identifikasi library smooth-scroll (DevTools) dan catat durasi/easing-nya |

- Catatan batasan: DevTools TIDAK bisa dibuka di browser cloud saat pilot (22 Nov 2026), jadi semua @keyframes, durasi, easing, dan delay persis dari kode TIDAK TERCATAT — semua durasi di atas hanya yang terukur dari stills berwaktu. Perlu inspeksi ulang di Chrome Jo untuk nilai kode persis.

- State komponen: empty/no-data, loading, error, hover, aktif/nonaktif — TIDAK TERCATAT di kedua sumber.
- Filter/sort/pencarian, pagination, "load more", infinite scroll: TIDAK ADA yang tercatat.
- Form: TIDAK ADA form yang tercatat di situs ini (tidak ada form kontak/inquiry yang teramati).
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian. Satu-satunya alur: navigasi — klik tautan nav/menu/footer → halaman terkait; klik "Browse all work" → halaman Work; klik "Browse all news" → halaman News; klik "Play Reel" → showreel (pilot 22 Nov: terputar di modal fullscreen; tidak terputar saat Fase 0).
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (text fetch Tole + browser Fase 0). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop.
- Catatan terindeks (TIDAK terverifikasi di sini): UI dinamis Ottografie "on mobile… takes center stage, offering a fluid, app-inspired experience" dan kuis Columbia "built to work seamlessly on any device and browser" — rendering itu tidak diverifikasi dalam audit ini dan bukan perilaku situs axiscollectivehouse.example sendiri.
- Replika memakai fallback responsif dasar (media query: headline mengecil, grid menumpuk, nav menyederhanakan) — fallback ini ASUMSI, bukan hasil observasi (lihat laporan verifikasi).

## 11. YANG TIDAK ADA
- Tidak ada tombol berisi (filled button) di mana pun; semua CTA adalah text link.
- Tidak ada warna aksen; tidak ada tombol CTA di hero.
- Tidak ada form (kontak/inquiry/newsletter), kolom pencarian, keranjang, atau checkout.
- Tidak ada popup, modal, atau banner cookie yang teramati selama kunjungan.
- Tidak ada testimonial di homepage (terkonfirmasi Fase 0).
- Tidak ada pengalih bahasa; tidak ada toggle gelap/terang.
- Tidak ada caption atau ringkasan teks di samping player showreel (yang direkomendasikan generation prompt lama Tole sebagai "perbaikan" — BUKAN elemen situs asli).
- Tidak ada scrim gradien khusus di belakang headline (rekomendasi audit lama — BUKAN elemen yang teramati; stand-in foto hero yang gelap adalah pengganti foto, bukan scrim tambahan).
- Tidak ada custom cursor yang direplikasi (perilaku kini teramati di pilot 22 Nov — disc ~115 px berlabel Scroll/View/Play/Close — tapi belum dibangun; lihat section 12).
- Tidak ada baris copyright di footer yang tercatat.
- Loader/preloader kini TERAMATI di pilot 22 Nov (layar hitam + logo ape putih ~6 dtk, lalu curtain lift — §8A baris 9); belum dibangun di replika — lihat section 12.
- Halaman di balik login/paywall: tidak ada.
- PENYIMPANGAN SADAR dari generation prompt format lama Tole (bagian "GENERATION PROMPT" di prompt.md): prompt itu memerintahkan (1) situs SATU HALAMAN yang menggabungkan konten Studio (Partners, Belief, Recognition) ke homepage, (2) menambah caption + ringkasan satu kalimat di samping "Play Reel", (3) menambah scrim gradien gelap di belakang headline, (4) custom cursor + animasi entrance huruf-per-huruf, (5) footer lokasi/sosial sebagai "tambahan". Aturan Moy melarang menambah/mengubah: replika ini MULTI-PAGE (homepage, Work, Studio, case, News, Contact terpisah), TIDAK menambah caption/ringkasan/scrim/cursor/animasi yang tidak teramati. Alamat + sosial di footer BUKAN tambahan — keduanya teramati live di Fase 0. Penyimpangan ini dicatat di laporan verifikasi.

## 12. YANG BELUM PASTI
- Headline hero: text fetch Tole TIDAK mengembalikan teks headline hero ("not returned by the text fetch and is not invented here"); Fase 0 (browser live) mengamati "Digital Design Experience". Build mengikuti Fase 0. Perlu cek ulang live bila ada keraguan.
- KONFLIK FOOTER: catatan Tole §9 menyatakan footer homepage hanya email + telepon, tanpa alamat/sosial/form. Fase 0 (browser live) mengamati alamat "Willem II Singel 8, 6041 HS Roermond, Netherlands" + sosial Behance, Dribbble, LinkedIn, Instagram di footer. Build mengikuti Fase 0 (observasi live langsung). Kemungkinan text fetch Tole tidak menangkap footer lengkap (JS-heavy); perlu cek ulang live.
- KONFLIK URUTAN HOMEPAGE: audit Tole §3 (top-to-bottom, as fetched) menempatkan Work SEBELUM Work in motion; generation prompt lama Tole menempatkan blok "Work in motion" langsung setelah hero (sebelum Work). Build mengikuti audit §3. Urutan relatif perlu verifikasi live.
- Penempatan persis kedua baris sub/intro hero ("We create digital experiences…" / "We are Axis Collective House…") di dalam hero TIDAK TERCATAT — keduanya ditampilkan di blok hero.
- Bentuk persis wordmark header (teks vs mark grafis) TIDAK TERCATAT; replika memakai teks "Axis Collective House".
- Isi dan perilaku overlay "Menu" TIDAK TERCATAT; overlay di replika (empat tautan nav + kontak) adalah pendekatan.
- Judul case di grid homepage TIDAK TERCATAT; penempatan judul kartu (di atas vs di bawah gambar) TIDAK TERCATAT.
- Judul/sub-judul proyek Work 02/14–14/14 TIDAK TERCATAT.
- Posisi/nomor grid keempat case yang isinya tercatat (Columbia Pictures, Ottografie, Amaterasu, Cambium) TIDAK TERCATAT — mereka dibangun sebagai halaman case tanpa tautan dari slot grid tertentu.
- URL persis halaman News, Contact, dan halaman-halaman case TIDAK TERCATAT (hanya / dan /work/ dan /studio/ yang terverifikasi dari Fase 0); file replika memakai slug yang masuk akal dan dicatat sebagai pendekatan.
- Daftar platform di "In the media" / "Spread the News" TIDAK TERCATAT (hanya heading, sub-heading, copy, dan CTA).
- Intro Studio terpotong: "We explore and push the boundaries of digital for brands and businesses that strive to enhance peopl…" — JANGAN dilengkapi; kelanjutan kalimat tidak tercatat.
- Prinsip "How we work" selain "01 Elevating sophistication across all senses": hanya fragmen kata yang tercatat (lihat 7.9); nomor, judul, dan wording lengkap TIDAK TERCATAT.
- Bentuk kata kerja Amaterasu: catatan Tole menulis "unravel[s] the complexities of Aleph" — bentuk persis di situs tidak terverifikasi; replika memakai "unravels".
- Teks kutipan klien Ottografie (Otto van den Toorn) dan Amaterasu (David Gundisch) TIDAK TERCATAT — hanya nama + peran quoter yang tercatat. Kutipan Columbia TIDAK TERCATAT sama sekali.
- Objective/Solution dengan heading persis untuk Ottografie, Amaterasu, Cambium TIDAK TERCATAT terpisah (hanya pola template case + isi yang dikutip di 7.8).
- Isi halaman News dan Contact TIDAK TERCATAT (kerangka pada pass ini).
- Heading halaman Studio ("Studio") mengikuti label nav; teks heading persis TIDAK TERCATAT terpisah.
- Urutan/gaya tampilan daftar Recognition TIDAK TERCATAT rinci.
- Foto hero: deskripsi "Venice at blue hour" berasal dari ANALISIS PIHAK KETIGA, bukan observasi live — video/foto tidak terputar/ter-render saat Fase 0. Semua foto case berhak cipta: tidak disalin mentah — replika memakai stand-in gradien dan mencatatnya sebagai perbedaan.
- KONFLIK CUSTOM CURSOR (revisi 23 Nov): klaim lama "perilaku TIDAK TERAMATI di kedua sumber" TERBANTAH oleh inspeksi animasi pilot 22 Nov 2026 — custom cursor TERAMATI: disc abu-abu translusen ~115 px dengan lag terlihat dan label Scroll/View/Play/Close (§8A baris 1). Replika TIDAK membangunnya — kandidat perbaikan build.
- KONFLIK LOADER/PRELOADER (revisi 23 Nov): klaim lama "tidak disebutkan di kedua sumber — tidak terverifikasi apakah ada" TERBANTAH oleh pilot 22 Nov — preloader TERAMATI: layar hitam + logo ape putih (dengan sparkle) ~6 dtk, lalu curtain lift (§8A baris 9). Replika TIDAK membangunnya — kandidat perbaikan build.
- KONFLIK SHOWREEL (revisi 23 Nov): Fase 0 menyatakan showreel tidak terputar; pilot 22 Nov mengamati klik "Play Reel" membuka modal fullscreen hitam dan showreel TERPUTAR (slider 0→77,5 dalam ~5 dtk; Pause/Mute di DOM tapi tak terlihat di stills — §8A baris 7). Replika hanya blok penanda — kandidat perbaikan build.
- KONFLIK MENU OVERLAY (revisi 23 Nov): isi/perilaku overlay Menu kini TERAMATI di pilot 22 Nov — overlay hitam fullscreen, tautan besar Work/Studio/News/Contact + sosial + gambar kiri, stagger slide-up diduga (§8A baris 13). Overlay replika (empat tautan + kontak) adalah pendekatan yang belum sesuai observasi — kandidat perbaikan build.
- KONFLIK HURUF HEADLINE (revisi 23 Nov): klaim lama Tole "huruf headline beranimasi masuk saat load" TIDAK terverifikasi di pilot — yang teramati adalah H1 naik baris-per-baris saat scroll (§8A baris 2 dan 4). Jangan membangun animasi huruf-per-huruf.
- KONFLIK HERO VIDEO (revisi 23 Nov): foto hero "Venice at blue hour" dari analisis pihak ketiga — pilot 22 Nov mengamati perahu bergerak di hero, jadi hero adalah video lambat atau still dengan layer perahu bergerak (§8A baris 11); langit/kubah statis di stills 5 dtk. Replika memakai stand-in foto statis — kandidat perbaikan build.
- Semua @keyframes/durasi/easing persis dari kode BELUM TERCATAT — DevTools tidak bisa dibuka di browser cloud saat pilot; perlu inspeksi ulang di Chrome Jo (lihat catatan batasan di §8A).
- Perilaku header saat scroll, hover state, state kosong/loading/error: TIDAK TERCATAT.
- Judul halaman (title tag) tiap halaman: TIDAK TERCATAT.
- Baris copyright / baris bawah footer: TIDAK TERCATAT.
- Layout tablet/mobile: belum terverifikasi. Halaman di balik login/paywall: tidak ada.
- Lebar maksimum konten, padding sisi, jarak antar-section: TIDAK TERCATAT angkanya; nilai di replika adalah pendekatan.
- Semua nilai hex: PERKIRAAN VISUAL (tidak ada hex yang dipublikasikan situs/Godly). Nama font: TIDAK dipublikasikan — jangan klaim nama font tertentu.
- Konten dinamis: tidak ada live data yang teramati; nilai yang ditampilkan adalah snapshot observasi 22 Nov 2026.
- Detail halaman Godly tidak bisa dibuka 22 Nov 2026 (fetch timeout; Godly kini redirect ke recent.design) — tidak ada skor/deskripsi Godly yang diklaim.
