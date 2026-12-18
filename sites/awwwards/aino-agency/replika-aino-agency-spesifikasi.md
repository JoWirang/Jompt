# SPESIFIKASI — REPLIKA 1:1 monolithatelier.example

- **URL situs:** https://monolithatelier.example
- **JENIS SITUS:** Agensi desain/teknologi (portfolio agensi — galeri karya, studi kasus, layanan, tentang, game arcade, jurnal, karier)
- **Tanggal observasi:** 26 Nov 2026 (observasi visual live oleh Agot, 05:48–06:07 +03, batch 4 proyek 2145 template, situs #18)
- **Sumber kebenaran:** `~/workspace/replika-website-270/inspeksi-visual-batch4-2026-11-26.md`, bagian "## 18. monolithatelier.example" dan "Catatan penutup"
- **Catatan:** semua nilai hex di bawah ini adalah **perkiraan visual**, bukan nilai dari stylesheet.

---

## 1. IDENTITAS

- **Nama situs:** monolithatelier.example (Monolith Atelier)
- **URL:** https://monolithatelier.example
- **Jenis situs:** Agensi desain/teknologi Skandinavia — portfolio agensi dengan karya, layanan, tentang, game arcade, jurnal, dan karier.
- **Tanggal observasi:** 26 Nov 2026.

## 2. PETA SITUS

Situs **BANYAK HALAMAN**. Halaman utama yang ditiru: homepage + Work, case study Nudie Jeans, Services, About, Play, Journal, dan Careers. Panel SETTINGS dan CONTACT adalah panel slide-in dari nav, bukan halaman terpisah.

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage | / | — |
| Work | /work | Nav "WORK" |
| Case study Nudie Jeans | /work/nudie-jeans | Work (GRID/LIST, "A001 Nudie Jeans") |
| Services | /services | Nav "SERVICES" |
| About | /about | Nav "ABOUT" |
| Play | /play | Nav "PLAY" |
| Journal | /journal | Footer halaman dalam "JOURNAL" |
| Careers | /careers | Footer halaman dalam "CAREERS" |

Halaman di balik login / paywall: tidak ada yang teramati.

## 3. PALET WARNA (perkiraan visual)

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Abu-abu pucat | #E8E8E6 | Latar homepage dan latar area gambar yang sedang load |
| Putih / off-white | #F4F4F2 | Latar halaman dalam (perkiraan) |
| Hitam | #111111 | Teks utama, baris daftar yang merupakan tautan |
| Abu-abu sedang | #8A8A86 | Teks sekunder, baris daftar yang merupakan teks biasa |
| Abu-abu gelap | #555555 | Teks sekunder gelap (perkiraan) |

## 4. TIPOGRAFI

- **Font display:** sans grotesk untuk label nav, judul halaman, dan wordmark "monolithatelier.example" di footer (berat regular/medium, teramati).
- **Font isi:** sans regular untuk paragraf dan baris daftar.
- **Font mono:** monospace untuk patung ASCII homepage, game arcade PLAY, dan jam live footer.
- **Gaya khas:** teks nav dan judul memakai huruf kapital; patung ASCII memakai karakter teks rapat membentuk bentuk tiga dimensi.
- **Alignment:** nav rata atas; judul halaman rata kiri (teramati); wordmark footer memenuhi lebar halaman.
- **Berat font:** regular/medium untuk teks utama; jangan dibuat extra-bold.

## 5. LAYOUT UMUM

- Full-width; homepage adalah satu viewport penuh berisi patung ASCII, tanpa section di bawahnya yang teramati.
- Nav atas tetap (fixed) di semua halaman: logo kiri, menu tengah, tombol SETTINGS dan CONTACT kanan.
- Halaman dalam memakai container isi dengan padding sisi standar; footer besar di bawah halaman dalam.
- Radius sudut: 0 / nyaris 0 (teramati); bayangan tidak teramati.

## 6. URUTAN SECTION PER HALAMAN

### 6.1 Homepage (/)
1. Nav atas tetap: "Monolith Atelier", "WORK", "SERVICES", "ABOUT", "PLAY", "SETTINGS", "CONTACT"
2. Hero: patung ASCII-art yang terus morphing, mengisi viewport, latar abu-abu pucat — TIDAK ada headline tertulis, section, harga, atau footer yang teramati
3. (Panel slide-in SETTINGS dan CONTACT, dibuka dari nav — lihat §7.2)

### 6.2 Work (/work)
1. Nav atas tetap
2. "PROJECTS", pengalih "GRID" / "LIST"
3. GRID: 17 proyek tertaut (A001 Nudie Jeans … A027 Hunkydory)
4. LIST: 41 baris, 001–041, 2019–2026
5. Footer halaman dalam (lihat §7.9)

### 6.3 Case study Nudie Jeans (/work/nudie-jeans)
1. Nav atas tetap
2. "A001", "Nudie Jeans", "Solutions", "E-commerce, Digital Design, Centra", "2025", "nudiejeans.com"
3. Enam foto
4. "More than Jeans", "Digital pioneers", "Bridging online and physical", "The fit guide", "How it's built"
5. Penghargaan "Silver," / "European Design Awards 2026"
6. CTA "Let's talk" / "Start a conversation"
7. Footer halaman dalam

### 6.4 Services (/services)
1. Nav atas tetap
2. Pernyataan pembuka (lihat §7.5)
3. Tiga kolom: "E-COMMERCE STOREFRONTS", "DESIGN STUDIO", "INTELLIGENCE LAYER"
4. "EXPLORE OUR WORK" (Nudie Jeans, Samsøe Samsøe, Emma S, Beyond Medals)
5. 21 "CAPABILITIES"
6. Tautan "FIND OUT MORE"
7. CTA "JOIN US IN BUILDING THE FUTURE OF DIGITAL COMMERCE." / "START A PROJECT"
8. Footer halaman dalam

### 6.5 About (/about)
1. Nav atas tetap
2. Pernyataan pembuka (lihat §7.6)
3. Nilai: "TURNING SHOPPING INTO BRAND EXPERIENCE", "CREATIVE MEETS COMMERCIAL", "PEOPLE BEFORE PRODUCTS", "EMBRACE SIMPLICITY"
4. Fakta: "FOUNDED 2011", "EMPLOYEES 11", kantor Gothenburg + Oslo
5. Footer halaman dalam

### 6.6 Play (/play)
1. Nav atas tetap
2. "PLAY", game arcade ASCII "TEXTRIS", "SNEKST", "PAKKU"
3. "ARROWS TO SELECT / ENTER TO PLAY"
4. "HIGHSCORES" dan "GRAND CHAMPIONS"
5. Footer halaman dalam

### 6.7 Journal (/journal)
1. Nav atas tetap
2. "JOURNAL", "Thinking on commerce, engineering, and the work we do."
3. 33 entri bertanggal
4. Footer halaman dalam

### 6.8 Careers (/careers)
1. Nav atas tetap
2. "Come work with us", aplikasi spekulatif ke "hello@monolithatelier.example"
3. Perks (lihat §7.10)
4. Footer halaman dalam

## 7. PER SECTION

### 7.1 Homepage — hero patung ASCII
- TIDAK ada headline tertulis, section, atau harga di homepage.
- Hero adalah satu patung ASCII-art yang terus morphing di latar abu-abu pucat, mengisi viewport.
- Bentuk patung yang teramati: bentuk vas/jam pasir lebar, kolom vertikal tipis, dan pita double-helix berputar — di posisi scroll yang berbeda patung mengambil bentuk berbeda.
- Di satu titik, setelah klik karya itu, patung berubah menjadi wordmark ASCII raksasa bertuliskan "Monolith Atelier".
- Scroll ke bawah ~16 layar dan menekan End tidak pernah mencapai section atau footer lebih lanjut; halaman tetap di animasi ASCII sepanjang itu.
- TIDAK ada footer homepage yang teramati. Satu-satunya CTA adalah item nav.

### 7.2 Nav atas + panel slide-in
- Nav atas tetap: "Monolith Atelier" (logo, kiri atas), "WORK", "SERVICES", "ABOUT", "PLAY" (tengah), "SETTINGS" (tombol) dan "CONTACT" (kanan).
- Panel SETTINGS (slide-in, dibuka dari nav, ditutup tanpa perubahan):
  - "SETTINGS", "MOOD", "DARK", "LIGHT" (terpilih), "IMG", "IMAGE" (terpilih), "TEXT", "PIXEL", "CLOSE"
  - Saat panel SETTINGS terbuka, hero di belakang tampil sebagai gambar halftone-dot.
- Panel CONTACT (slide-in, dibuka dari nav, ditutup tanpa perubahan):
  - "CONTACT", "Let's build something great.", "NEW BUSINESS", "Julie Nord", "hello@monolithatelier.example"
  - Tombol: "OPEN GMAIL", "COPY EMAIL", "BOOK AN INTRO"
  - "FOLLOW", "INSTAGRAM", "LINKEDIN"
  - "GBG", "VIKTORIAGATAN 2A", "411 25", "GOTHENBURG, SWEDEN"
  - "OSL", "STORGATA 36D", "0182", "OSLO, NORWAY"
- Kontak hanya via email/tombol — tidak ada form kontak.

### 7.3 Work (/work)
- Judul: "PROJECTS"; pengalih tampilan: "GRID" / "LIST".
- GRID: 17 proyek tertaut, dari "A001 Nudie Jeans" sampai "A027 Hunkydory". Nama-nama proyek di antara keduanya **tidak tercatat** di laporan inspeksi — hanya titik awal dan titik akhir yang terverifikasi.
- LIST: 41 baris, 001–041, tahun 2019–2026. Contoh terverifikasi: "001 NUDIE JEANS 2025", "003 AXEL ARIGATO 2026", "041 ACOS 2018". Baris hitam adalah tautan, baris abu-abu adalah teks biasa. Isi baris lainnya **tidak tercatat** di laporan inspeksi.
- Thumbnail grid WORK tidak pernah terlihat di screenshot selama sesi observasi (area abu-abu kosong), walau LIST render jelas.

### 7.4 Case study Nudie Jeans (/work/nudie-jeans)
- "A001", "Nudie Jeans", "Solutions", "E-commerce, Digital Design, Centra", "2025", "nudiejeans.com".
- Enam foto (close-up jaket denim; screenshot situs menampilkan "NEW ARRIVALS").
- Heading: "More than Jeans", "Digital pioneers", "Bridging online and physical", "The fit guide", "How it's built".
- Daftar tech di "How it's built": "Platform Centra, headless", "CMS Storyblok", "Frontend Next.js, React", "Markets 54 countries, 11 currencies".
- Penghargaan: "Silver," / "European Design Awards 2026".
- CTA: "Let's talk" / "Start a conversation".

### 7.5 Services (/services)
- Pernyataan pembuka (verbatim): "A design agency that can build things, and a tech partner that cares about taste. We align brand, experience, and agentic engineering so the creative idea survives contact with real commerce."
- Tiga kolom: "E-COMMERCE STOREFRONTS" ("CENTRA", "SHOPIFY"), "DESIGN STUDIO", "INTELLIGENCE LAYER".
- "EXPLORE OUR WORK": Nudie Jeans, Samsøe Samsøe, Emma S, Beyond Medals.
- 21 "CAPABILITIES", dari "Creative Direction" sampai "CRO+SEO". Daftar lengkap ke-21 capabilities **tidak tercatat** di laporan inspeksi — hanya titik awal dan titik akhir yang terverifikasi.
- Tautan "FIND OUT MORE".
- CTA: "JOIN US IN BUILDING THE FUTURE OF DIGITAL COMMERCE." / "START A PROJECT".

### 7.6 About (/about)
- Pernyataan pembuka (verbatim): "Scandinavian design and technology agency committed to innovation and collaboration. For over fifteen years, Monolith Atelier has helped brands find their inner voice and stay relevant in a sloppy digital world ruled by sameness."
- Nilai: "TURNING SHOPPING INTO BRAND EXPERIENCE", "CREATIVE MEETS COMMERCIAL", "PEOPLE BEFORE PRODUCTS", "EMBRACE SIMPLICITY".
- Fakta: "FOUNDED 2011", "EMPLOYEES 11", kantor Gothenburg + Oslo.

### 7.7 Play (/play)
- "PLAY".
- Game arcade ASCII: "TEXTRIS", "SNEKST", "PAKKU".
- "ARROWS TO SELECT / ENTER TO PLAY".
- "HIGHSCORES" — TEXTRIS teratas: "1. VDA 174244". Entri highscore lainnya **tidak tercatat** di laporan inspeksi.
- "GRAND CHAMPIONS" — teratas: "1. SAL 338022". Entri lainnya **tidak tercatat** di laporan inspeksi.
- Apakah game benar-benar bisa dimainkan **tidak terverifikasi** — tidak dimainkan saat observasi (keyboard saja, tidak dicoba).

### 7.8 Journal (/journal)
- "JOURNAL".
- "Thinking on commerce, engineering, and the work we do."
- 33 entri bertanggal; terbaru: "2026-10-25 Is frontend a solved problem?" (design).
- Judul dan tanggal 32 entri lainnya **tidak tercatat** di laporan inspeksi.

### 7.9 Footer (halaman dalam saja, bukan homepage)
- Terlihat di semua halaman dalam, bukan di homepage.
- Wordmark raksasa "monolithatelier.example", "GBG/OSL", jam live, "NEW BUSINESS", "hello@monolithatelier.example", "JOURNAL", "CAREERS", "LINKEDIN", "INSTAGRAM".
- Jam live berdetik tiap detik, contoh: "THURSDAY 05:54:05", lalu "THURSDAY 05:56:39".

### 7.10 Careers (/careers)
- "Come work with us".
- Aplikasi spekulatif ke "hello@monolithatelier.example".
- Perks: "Hybrid remote", "6 weeks paid vacation", "Laptop", "Paid phone", "Noise cancelling headphones", "Great health insurance", "Pension package".
- Tidak ada peran terbuka spesifik yang dicantumkan.

### 7.11 Harga
- TIDAK ada harga atau mata uang Monolith Atelier di mana pun di situs.
- Satu-satunya harga yang terlihat ada di dalam screenshot klien — "Barney Worker Jacket Black 1800 SEK" — yaitu harga produk klien (Nudie Jeans), BUKAN harga Monolith Atelier.

### 7.12 Loader
- TIDAK ada loader dengan teks, persen, logo, atau progress bar yang terlihat di load pertama maupun kedua reload. Hero ASCII muncul langsung.
- Di reload hanya ada frame transisional singkat — sekali layar abu-abu yang sebagian besar kosong dengan garis putus-putus, sekali hanya bentuk ASCII putus-putus tanpa nav — berlangsung paling lama beberapa detik; tidak ada durasi loader yang bisa diukur karena tidak ada loader untuk diukur.

## 8. KOMPONEN & INTERAKSI

- **Patung ASCII homepage:** morphing terus-menerus; berubah bentuk dengan scrolling; sekali berubah menjadi wordmark ASCII raksasa "Monolith Atelier" setelah klik (pemicu tidak terverifikasi — lihat §8A).
- **Panel slide-in:** SETTINGS dan CONTACT dibuka dari nav dan ditutup tanpa perubahan; saat SETTINGS terbuka, hero di belakang tampil sebagai gambar halftone-dot.
- **Efek scramble:** label nav dan baris daftar menunjukkan efek scramble karakter singkat (contoh "SERVICES" sempat ter-scramble); teks akhirnya kembali menjadi teks normal yang bisa dibaca.
- **Jam live footer:** berdetik tiap detik.
- **Gambar besar load lambat:** thumbnail grid WORK dan hero Nudie Jeans kosong abu-abu pucat selama beberapa detik sebelum foto muncul.
- **Work GRID/LIST:** pengalih "GRID"/"LIST"; baris LIST hitam adalah tautan, baris abu-abu teks biasa.
- **Game PLAY:** daftar game + highscore tampil; playability tidak terverifikasi.
- **Video:** TIDAK ada video di halaman mana pun — gerakannya animasi ASCII/canvas, bukan video.
- **Cookie banner / pop-up / form:** TIDAK ada cookie banner, pop-up consent, dan form di halaman mana pun.
- **Quirk tautan:** klik beberapa tautan (Nudie Jeans, JOURNAL, CAREERS) mengubah URL tapi meninggalkan konten halaman sebelumnya yang tampil sampai halaman di-reload, setelah itu halaman yang benar render.

### §8A — Animasi per gerakan individual

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Patung ASCII homepage morphing terus-menerus | Otomatis, terus-menerus | Bentuk ASCII berubah-ubah tanpa henti di latar abu-abu pucat, mengisi viewport | tidak tercatat | V |
| 2 | Bentuk patung berubah dengan scroll (vas/jam pasir lebar, kolom vertikal tipis, pita double-helix berputar) | Scroll | Di posisi scroll berbeda patung mengambil bentuk berbeda: vas/jam pasir lebar, kolom vertikal tipis, pita double-helix yang berputar | tidak tercatat | V |
| 3 | Reveal wordmark ASCII raksasa "Monolith Atelier" | Tidak terverifikasi (terlihat sekali, setelah klik karya itu) | Patung berubah menjadi wordmark ASCII raksasa bertuliskan "Monolith Atelier"; apakah dipicu klik atau posisi scroll tidak terverifikasi | tidak tercatat | B |
| 4 | Efek scramble karakter singkat pada label nav dan baris daftar | Load halaman / masuk view (contoh "SERVICES" sempat ter-scramble) | Karakter ter-scramble singkat lalu kembali menjadi teks normal yang bisa dibaca | tidak tercatat | V |
| 5 | Jam live footer berdetik tiap detik | Otomatis, tiap detik | Jam footer berdetik tiap detik, contoh "THURSDAY 05:54:05", lalu "THURSDAY 05:56:39" | tidak tercatat | V |
| 6 | Frame transisional singkat saat reload | Reload halaman | Sekali layar abu-abu yang sebagian besar kosong dengan garis putus-putus, sekali hanya bentuk ASCII putus-putus tanpa nav; berlangsung paling lama beberapa detik | tidak tercatat | V |
| 7 | Gambar besar load lambat (thumbnail grid WORK dan hero Nudie Jeans kosong abu-abu pucat sebelum foto muncul) | Load halaman | Area gambar kosong abu-abu pucat selama beberapa detik sebelum foto muncul | tidak tercatat | V |
| 8 | Panel SETTINGS slide-in | Klik tombol "SETTINGS" di nav | Panel slide-in terbuka dengan "SETTINGS", "MOOD", "DARK", "LIGHT" (terpilih), "IMG", "IMAGE" (terpilih), "TEXT", "PIXEL", "CLOSE"; ditutup tanpa perubahan | tidak tercatat | V |
| 9 | Panel CONTACT slide-in | Klik "CONTACT" di nav | Panel slide-in terbuka dengan "CONTACT", "Let's build something great.", "NEW BUSINESS", "Julie Nord", "hello@monolithatelier.example", tombol "OPEN GMAIL", "COPY EMAIL", "BOOK AN INTRO", "FOLLOW", "INSTAGRAM", "LINKEDIN", "GBG", "VIKTORIAGATAN 2A", "411 25", "GOTHENBURG, SWEDEN", "OSL", "STORGATA 36D", "0182", "OSLO, NORWAY"; ditutup tanpa perubahan | tidak tercatat | V |
| 10 | Hero di belakang panel SETTINGS tampil sebagai gambar halftone-dot | Panel SETTINGS terbuka | Hero ASCII di belakang panel tampil sebagai gambar halftone-dot selama panel terbuka | tidak tercatat | V |
| 11 | Thumbnail grid WORK tampil dengan foto | Load halaman /work | Thumbnail grid tidak pernah terlihat di screenshot selama sesi observasi (area abu-abu kosong), walau LIST render jelas | tidak tercatat | X |
| 12 | Loader berteks / persen / logo / progress bar | Load halaman | Tidak ada loader dengan teks, persen, logo, atau progress bar di load pertama maupun kedua reload; hero ASCII muncul langsung | tidak tercatat | X |
| 13 | Video autoplay / player / kontrol / durasi | — | Tidak ada video yang teramati di halaman mana pun; gerakannya animasi ASCII/canvas, bukan video | tidak tercatat | X |
| 14 | Cookie banner / pop-up consent muncul | — | Tidak ada cookie banner, pop-up consent, dan form yang terlihat di halaman mana pun | tidak tercatat | X |
| 15 | Game PLAY benar-benar bisa dimainkan (TEXTRIS, SNEKST, PAKKU) | Keyboard ("ARROWS TO SELECT / ENTER TO PLAY") | Tidak dimainkan saat observasi — keyboard saja, tidak dicoba; apakah game benar-benar bisa dimainkan tidak terverifikasi | tidak tercatat | B |
| 16 | Hover state (semua elemen) | Hover | Tidak dites / tidak tercatat saat observasi | tidak tercatat | B |
| 17 | Footer homepage tercapai saat scroll | Scroll ~16 layar + End | Tidak pernah tercapai secara visual meski ~16 layar scroll dan End; apakah homepage punya footer sama sekali tidak terverifikasi | tidak tercatat | B |
| 18 | Perubahan tampilan dari pilihan SETTINGS (DARK, TEXT, PIXEL) diterapkan | Klik pilihan di panel SETTINGS | Panel dibuka dan ditutup tanpa perubahan; efek penerapan pilihan DARK / TEXT / PIXEL tidak terverifikasi | tidak tercatat | B |

Terdokumentasi: 9 gerakan. Belum teramati: 9 gerakan/elemen.

## 9. ALUR

- **Navigasi:** klik item nav → halaman yang bersangkutan (WORK, SERVICES, ABOUT, PLAY; JOURNAL dan CAREERS dari footer halaman dalam).
- **Panel SETTINGS:** klik "SETTINGS" → panel slide-in terbuka → pilih opsi / klik "CLOSE" → panel tertutup tanpa perubahan yang terverifikasi.
- **Panel CONTACT:** klik "CONTACT" → panel slide-in terbuka → klik "OPEN GMAIL" / "COPY EMAIL" / "BOOK AN INTRO" atau tautan sosial → panel ditutup. Kontak hanya via email/tombol — tidak ada form.
- **Work:** "GRID"/"LIST" mengganti tampilan daftar proyek; klik proyek (mis. Nudie Jeans) → case study.
- **Play:** "ARROWS TO SELECT / ENTER TO PLAY" (playability tidak terverifikasi).
- **Karier:** aplikasi spekulatif via email ke "hello@monolithatelier.example" (tidak ada form).
- **Quirk (lihat §8):** klik beberapa tautan (Nudie Jeans, JOURNAL, CAREERS) mengubah URL tapi konten halaman sebelumnya tetap tampil sampai reload.

## 10. RESPONSIF

- **Belum terverifikasi:** layout tablet/mobile tidak teramati; menu mobile tidak dibuka.
- Desktop: seperti dideskripsikan di atas.

## 11. YANG TIDAK ADA

- Tidak ada headline tertulis, section, harga, atau footer di homepage.
- Tidak ada loader berteks/persen/logo/progress bar.
- Tidak ada video di halaman mana pun.
- Tidak ada cookie banner, pop-up consent, atau form di halaman mana pun.
- Tidak ada harga atau mata uang Monolith Atelier di mana pun.
- Tidak ada peran terbuka spesifik di Careers.
- Tidak ada footer homepage yang teramati.

## 12. YANG BELUM PASTI

- Apakah homepage punya footer sama sekali (tidak pernah tercapai secara visual meski ~16 layar scroll dan End; footer ada di data halaman dalam saja).
- Apakah reveal ASCII "Monolith Atelier" raksasa dipicu klik atau posisi scroll (terlihat sekali, setelah klik, tidak diverifikasi ulang).
- Identitas persis patung ASCII — subjeknya tidak berlabel dan tidak bisa dinyatakan definitif.
- Thumbnail grid WORK (tidak terlihat di screenshot di sesi ini, walau tercantum di data halaman).
- Apakah game PLAY benar-benar bisa dimainkan (tidak dimainkan — keyboard saja, tidak dicoba).
- Durasi loader apa pun (tidak ada loader untuk diukur); semua durasi animasi "tidak tercatat".
- Nama proyek GRID di antara A001 Nudie Jeans dan A027 Hunkydory; isi baris LIST selain contoh yang tercatat; daftar lengkap 21 CAPABILITIES; judul/tanggal 32 entri JOURNAL selain yang terbaru.
- Perilaku video, cookie, atau form apa pun di luar halaman yang dikunjungi.
- Efek penerapan pilihan SETTINGS (DARK / TEXT / PIXEL) dan hover state.
- Quirk tautan yang mengubah URL tapi konten lama tetap tampil sampai reload (teramati; penyebabnya tidak tercatat).
