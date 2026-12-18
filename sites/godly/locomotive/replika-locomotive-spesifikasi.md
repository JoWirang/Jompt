# Spesifikasi Replika — Tessa Mercer Works (#94)

- **URL:** https://tessamercerworks.example
- **JENIS SITUS:** Company profile / agensi digital-first + multi-halaman (portofolio / studi kasus)
- **Tanggal observasi:** 26 Nov 2026 (observasi live Agot; desktop, 07:20–07:31 UTC)
- **Catatan:** hex adalah perkiraan visual.
- **Sumber:** laporan inspeksi visual batch 19 (`inspeksi-visual-batch19-2026-11-26.md`), bagian Tessa Mercer Works. Tidak ada pembukaan situs asli, tidak ada fetch web, tidak ada karangan. Yang tidak terverifikasi ditulis "tidak tercatat".

## 1. IDENTITAS

- **Nama situs:** Tessa Mercer Works
- **URL:** https://tessamercerworks.example (homepage berbahasa Inggris redirect ke https://tessamercerworks.example)
- **Judul homepage:** "Tessa Mercer Works | Montreal web agency"
- **JENIS SITUS:** Company profile / agensi digital-first + multi-halaman — agensi desain digital-first di Montreal; portofolio studi kasus, halaman agensi, karier, blog, kontak, dan toko eksternal
- **Tanggal observasi:** 26 Nov 2026
- **Sifat konten:** statis sebagian besar; tidak ada harga live, stok, atau feed dinamis yang teramati di situs utama. Bahasa: Inggris (redirect ke /en); ada link "Français" (versi Prancis tidak dibuka — tidak tercatat). Mode gelap/terang: tidak tercatat.
- **Harga layanan:** TIDAK ADA harga layanan, biaya proyek, atau gaji di halaman mana pun di situs utama yang dibuka. Satu-satunya angka uang ada di toko eksternal (lihat §7, halaman Store).

## 2. PETA SITUS

Situs BANYAK HALAMAN.

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage | https://tessamercerworks.example (redirect dari https://tessamercerworks.example) | logo / home |
| Work (indeks proyek) | https://tessamercerworks.example | header "Work", footer "Work", homepage "See all projects" |
| Agency | https://tessamercerworks.example | header "Agency", homepage "Agency →" |
| About (redirect) | https://tessamercerworks.example → https://tessamercerworks.example | URL langsung (redirect teramati) |
| Careers | https://tessamercerworks.example | header "Careers", homepage "Careers →" |
| Contact ("Let's talk") | https://tessamercerworks.example | header "Let's talk", footer "Let's talk" |
| Blog | https://tessamercerworks.example | footer "Blog", homepage "Our blog" |
| Case study Lightship | https://tessamercerworks.example | homepage "Featured work", indeks Work |
| Store (EKSTERNAL) | https://tessamercerworks.example | header "Store", footer "Store", homepage "Check out our gear ↗" |
| Store di situs utama (404) | https://tessamercerworks.example = 404 | URL langsung |
| Pricing (404) | https://tessamercerworks.example = 404 | URL langsung (tidak ada link pricing di header/footer) |
| 404 (Page Not Found) | dipakai untuk /en/pricing dan /en/store | URL langsung |

- **TIDAK ADA halaman pricing:** /en/pricing mengembalikan "Page Not Found". JANGAN buat pricing.html.
- **TIDAK ADA halaman About mandiri:** /about redirect ke /agency. JANGAN buat about.html — link About menuju agency.html.
- **TIDAK ADA halaman Store di situs utama:** /en/store = 404; Store adalah situs eksternal https://tessamercerworks.example Direplika sebagai store.html terpisah dengan catatan jujur bahwa itu situs eksternal.
- **Halaman utama yang direplika:** index (homepage), work, agency, careers, contact, blog, lightship (case study), store (replika situs eksternal), not-found.
- **Halaman yang tidak dibuka / tidak terverifikasi:** 46 halaman case-study lainnya (hanya Lightship yang dibuka); halaman detail pekerjaan individual; halaman artikel blog individual (hanya indeks blog yang dibuka); halaman Privacy; link eksternal "Tessa Mercer Works Scroll", "Annual trips", "Dynasty"; halaman produk, bag/cart, dan checkout store; versi Prancis ("Français"). Halaman-halaman itu hanya dicatat namanya/URL-nya; isinya tidak tercatat.

## 3. PALET WARNA

Hex adalah perkiraan visual.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Hitam | #000000 | layar loader penuh; dialog cookie |
| Putih | #FFFFFF | latar utama semua halaman; grid isometrik halaman 404 |
| Hitam / teks utama | #111111 | teks utama, judul |
| Abu-abu teks sekunder | #666666 | teks sekunder, meta (perkiraan visual) |
| Merah (film hero) | #D32F2F | frame film hero (wajah berwarna merah) — perkiraan visual |
| Biru (film hero) | #1E40AF | frame film hero (close-up wajah berwarna biru) — perkiraan visual |
| Abu-abu garis | #E5E5E5 | garis pemisah, border (perkiraan visual) |

- Tema keseluruhan: putih/terang, teks hitam, loader hitam penuh, film hero berwarna merah/biru.
- Warna aksen persis tidak tercatat — tidak tercatat.

## 4. TIPOGRAFI

- **Font:** sans-serif grotesque untuk isi (nama font persis tidak tercatat — tidak tercatat); serif untuk "Tessa Mercer Works®" di loader dan "Page Not Found" di halaman 404 (teramati).
- **Berat:** judul besar medium–bold (teramati); isi regular; label kecil regular–medium. Jangan dibuat extra-bold.
- **H1 homepage:** "Tessa Mercer Works® Digital-first Design Agency" — besar, rata kiri (teramati).
- **H1 Agency:** tidak tercatat persis (judul halaman "Agency | Tessa Mercer Works"); H1 Blog: "Blog"; H1 Careers: "Careers"; judul Contact: "Let's talk | Tessa Mercer Works"; H1 404: "Page Not Found" (huruf serif besar).
- **Alignment:** umumnya rata kiri.

## 5. LAYOUT UMUM

- Layout container dengan lebar maksimum (nilai persis tidak tercatat — tidak tercatat), padding sisi, jarak antar-section.
- Hero film full-bleed (melebar menjadi full-bleed saat scroll — teramati).
- Garis pemisah tipis antar-section; radius sudut kecil (nilai persis tidak tercatat).
- Header satu baris: logo "Tessa Mercer Works®" kiri, menu tengah, "Let's talk" kanan.
- Footer multi-kolom (Menu / Social / External) + alamat dan kontak.
- Layout mobile/tablet tidak terverifikasi (hanya desktop).

## 6. URUTAN SECTION PER HALAMAN

### Homepage (index.html)
1. Loader (layar hitam penuh — lihat §8)
2. Header/nav
3. Hero — H1 "Tessa Mercer Works® Digital-first Design Agency", badge "OPS DES DEV", film bergerak layar penuh, "Scroll to see our work ↓", "©2008-2026"
4. "Seven Years Running 2018-2024" + link "The dynasty →"
5. "Featured work" (Lightship, Wolverine Worldwide, The Drake Hotel, Dulcedo, Scout Motors)
6. "All Work" / "See all projects" — daftar 47 proyek per tahun
7. Intro agensi + link "Agency →" dan "Careers →" + "Always looking for top shelf talent"
8. "Extras (13)" — Articles (6 link), trip "Culture" (2017–2024), "Store" / "Check out our gear ↗"
9. CTA "Let's talk"
10. "Our blog" — tiga artikel terbaru
11. Footer
12. Dialog cookie (kanan bawah, setiap halaman)

### Work (work.html)
1. Header/nav
2. "All projects ⁴⁷" + intro + filter (All 47, Branding 15, Digital 46, Experience 34, E-commerce 07, Content 10)
3. Daftar proyek (kolom nama / sektor / lokasi)
4. Footer + dialog cookie

### Agency (agency.html)
1. Header/nav
2. Intro agensi + "Digital-first Design™" + "Made in Montréal" + manifesto + tombol "Watch film" "[01:11]"
3. "Capabilities" — Digital, Branding
4. Tim — "Design 9 people", "Development 11 people", "Operations 8 people" (28 orang)
5. "Awards & Recognitions (287)"
6. Footer + dialog cookie

### Careers (careers.html)
1. Header/nav
2. H1 "Careers" + intro (terpotong dalam pembacaan) + "View jobs↓"
3. "Culture"
4. "Trips (5)" — terbaru "Panama", "April 2025", "Watch film"
5. "Our Values" (1–4)
6. "Positions(5)" — terbuka (3) dan "Closed" (2)
7. Footer + dialog cookie

### Contact (contact.html)
1. Header/nav
2. "Let's talk" — teks kontak (email / telepon / alamat); TIDAK ada form
3. Footer + dialog cookie

### Blog (blog.html)
1. Header/nav
2. H1 "Blog" — 11 artikel, masing-masing "Read the article →"
3. "Dossiers" (10 dossier)
4. Footer + dialog cookie

### Case study Lightship (lightship.html)
1. Header/nav
2. "Case Study" + kategori + "©2025" + sektor + lokasi + tagline
3. "About"
4. "Awards (2)"
5. "Mandate"
6. "Approach"
7. "Credits"
8. "Next Project: The Drake Hotel ©2025 Hospitality Toronto, Canada"
9. Footer + dialog cookie

### Store eksternal (store.html)
1. Header toko "Tessa Mercer Works Store®" + catatan jujur situs eksternal
2. "Ships Worldwide", "Open 24/7", "New collection Spring — 2024"
3. Grid 11 produk + harga
4. Banner cookie toko (berbeda dari situs utama)

### 404 (not-found.html)
1. Grid isometrik putih + figur kecil berjalan yang terpotong
2. "Page Not Found" huruf serif besar + "The page you are looking for could not be found." + "← Back to homepage"

## 7. PER SECTION

### 7.1 Homepage — header
- Logo: "Tessa Mercer Works®" (kiri).
- Menu (urutan persis): "Work", "Agency", "Careers", "Store", "Let's talk".
- Tidak ada kolom pencarian, keranjang, atau akun yang teramati.

### 7.2 Homepage — hero
- H1 (verbatim): "Tessa Mercer Works® Digital-first Design Agency".
- Badge: "OPS DES DEV".
- Film bergerak layar penuh: close-up wajah (berwarna merah dan biru di kunjungan berbeda) dengan blok pixel di bagian mata. Frame yang terlihat di kunjungan berbeda: wanita ber-hoodie berwarna merah, wajah pria berwarna merah, close-up wajah berwarna biru — semuanya dengan blok pixel di bagian mata.
- Baris (verbatim): "Scroll to see our work ↓".
- Teks (verbatim): "©2008-2026".
- Di replika, hero adalah panel berlabel (bukan video) — tidak ada tag `<video>` di build.

### 7.3 Homepage — "Seven Years Running 2018-2024"
- Judul (verbatim): "Seven Years Running 2018-2024".
- Link (verbatim): "The dynasty →".

### 7.4 Homepage — "Featured work"
- Judul (verbatim): "Featured work".
- Lima proyek: Lightship, Wolverine Worldwide, The Drake Hotel, Dulcedo, Scout Motors — masing-masing dengan "Read more about this project".
- Hanya Lightship yang dibuka sebagai case study; empat lainnya hanya nama di daftar (isi case study-nya tidak tercatat).

### 7.5 Homepage — "All Work" / daftar 47 proyek
- Judul (verbatim): "All Work" / "See all projects".
- Daftar 47 proyek dikelompokkan per tahun (2025, 2024…) dalam kolom nama / sektor / lokasi.
- Contoh baris yang teramati (verbatim): "FinalFinal — Music — New York, USA", "Air Inuit — Transportation — Montreal, Canada", "SiriusXM — Media — New York, USA", "Zap Energy — Energy", "Truck'n Roll — Logistics", "Wolverine Worldwide — Fashion", "Zero.fun — Curator", "Dulcedo — Talent management", "Lightship — Automotive — San Francisco, USA".
- Daftar lengkap 47 proyek tidak tercatat seluruhnya — hanya contoh di atas yang teramati; baris lain diberi placeholder jujur.

### 7.6 Homepage — intro agensi
- Teks (verbatim): "Design and code are only tools of expression. What sets us and our work apart is people."
- Teks (verbatim): "From strategy to deployment and maintenance, we're the ultimate digital one-stop shop."
- Link (verbatim): "Agency →", "Careers →".
- Teks (verbatim): "Always looking for top shelf talent".

### 7.7 Homepage — "Extras (13)"
- Judul (verbatim): "Extras (13)".
- "Articles" (6 link), contoh (verbatim): "Tessa Mercer Works x Lightship : Innovation Needs a Companion ↗", "Why don't we use front-end frameworks at Tessa Mercer Works? ↗". Judul 4 artikel lainnya tidak tercatat.
- Trip "Culture" (2017–2024), contoh (verbatim): "(2024) Tessa Mercer Works in Jamaica ↗". Trip lainnya tidak tercatat.
- "Store" / "Check out our gear ↗": "Pros de l'internet White T-Shirt" — $30; "Pros de l'internet Sand Hat" — $25; masing-masing "Buy now→".
- Catatan jujur harga: situs menulis harga teaser toko ini secara literal sebagai "30 USD" dan "25 USD". Di build, harga ditulis "$30" dan "$25" saja (tanpa kode ISO), sesuai aturan harga tugas ini.

### 7.8 Homepage — CTA "Let's talk" dan "Our blog"
- CTA (verbatim): "Let's talk".
- "Our blog" dengan tiga artikel terbaru (10 Nov 2026, 1 Oct 2026, 16 June 2026). Judul lengkap ketiga artikel ada di §7.12.

### 7.9 Homepage — footer
- Kolom "Menu": Work, Agency, Careers, Let's talk, Privacy, Français, tombol "Cookie preferences", Blog, "Newsletter ↓".
- Kolom "Social": Instagram, Twitter, LinkedIn, Behance, GitHub.
- Kolom "External": Store, Tessa Mercer Works Scroll, Annual trips, Dynasty.
- Alamat (verbatim): "1211 Jean-Talon Est Montréal (QC), Canada H2R 1W1".
- Telepon (verbatim): "Telephone +1 514 524 5678".
- Email (verbatim): "hello@tessamercerworks.example".
- Copyright (verbatim): "©2026".

### 7.10 Work — indeks proyek
- Judul (verbatim): "All projects ⁴⁷".
- Intro (verbatim): "We design, develop and ship digital products that drive success for our clients through fresh websites, strong brand systems and compelling creative content."
- Filter (verbatim): "All 47, Branding 15, Digital 46, Experience 34, E-commerce 07, Content 10".
- Baris proyek: lihat contoh di §7.5. Filter tidak diklik saat observasi.

### 7.11 Agency
- Intro (verbatim): "We are an independent agency with a deep skill set, big ideas, lots of heart and a global reputation."
- Teks (verbatim): "Digital-first Design™"; "Made in Montréal".
- Manifesto (ringkasan teramati): "Our mission is to help brands build a future where design and code are integral to their success…" — teks lengkap manifesto tidak tercatat.
- "Triforce" dari operations, design, dan development; didirikan 2008 oleh tiga founder (nama founder tidak tercatat).
- Tombol "Watch film" berlabel "[01:11]" di samping "Manifesto" — tidak diklik/diputar.
- "Capabilities" — Digital: Digital strategy, Content strategy, User experience, Copywriting, Art direction, Web design, Web development, Hosting, E-commerce. Branding: Brand identity, Logo design, Naming, Design system, Campaign, Content creation, Motion design, Photo direction, Video production.
- Tim dalam tiga grup: "Design 9 people", "Development 11 people", "Operations 8 people" (28 orang, masing-masing dengan tombol "Read more", tahun gabung 2008–2026). Nama anggota tim individual tidak tercatat.
- "Awards & Recognitions (287)", termasuk Awwwards "7 Agency of the Year", "79 Site of the Day", "64 Developer award", "36 Mobile Excellence".

### 7.12 Blog
- H1 (verbatim): "Blog".
- 11 artikel tercantum; terbaru (verbatim): "An agency that understands AI search: how we make websites ready for AI assistants", "November 10, 2026"; "Seven years as Awwwards Agency of the Year: what we learned", "October 1, 2026"; "Lessons from brand-led online stores: Mate Libre, Stenger Bike, Pangram Pangram", "June 16, 2026"; lalu artikel dari Agu 2023 dan Jan 2023 (judul tidak tercatat).
- Masing-masing "Read the article →".
- "Dossiers" — "In-depth collections on the topics we know best." (10 dossier, contoh verbatim: "Working with Tessa Mercer Works (5)", "Planning a website project (7)", "Choosing an agency (12)"). 7 dossier lainnya tidak tercatat.

### 7.13 Contact — TIDAK ada form
- Judul halaman: "Let's talk | Tessa Mercer Works".
- TIDAK ada form kontak. Halaman hanya berisi:
  - "Start a project, join the team or just drop us a line. Reach Tessa Mercer Works directly:"
  - "Email: hello@tessamercerworks.example"
  - "Phone: +1 514 524 5678"
  - "Studio: 1211 Jean-Talon Est, Montréal (QC) H2R 1W1, Canada"
- ANOMALI (lihat §12): teks kontak itu ada di data halaman tapi screenshot menampilkan area putih kosong (hanya header dan dialog cookie).
- Di replika, teks kontak tetap ditampilkan lengkap (sesuai data halaman), dengan catatan anomali di laporan beda.

### 7.14 Careers
- H1 (verbatim): "Careers".
- Intro (terpotong dalam pembacaan): "We believe in the potential of every individual, no matter their background. We're on the lookout fo…" — kelanjutan tidak tercatat.
- Link (verbatim): "View jobs↓".
- "Culture" (isi tidak tercatat).
- "Trips (5)" — terbaru (verbatim): "Panama", "April 2025", "Watch film" (film trip Panama tidak diputar).
- "Our Values" (verbatim): "1 Embrace flexibility", "2 Cultivate genuine friendships", "3 Have room to grow", "4 Have your team's back".
- "Positions(5)": terbuka — "Project Manager", "UX Strategist", "Front-end developer" (masing-masing "Read more about this position ↗"); "Closed" — "Art Director", "Back-end Developer".
- Tidak ada angka gaji yang ditampilkan untuk peran mana pun.

### 7.15 Case study Lightship
- Judul halaman: "Lightship | Tessa Mercer Works".
- Label (verbatim): "Case Study".
- Kategori (verbatim): "Digital, Experience, Content".
- Meta (verbatim): "©2025", "Automotive", "San Francisco, USA".
- Tagline (verbatim): "Electric mobility reimagined for the road."
- Teks (verbatim): "All-electric, aerodynamic and adventure-ready."
- Section: "About", "Awards (2)" (Site of the Day dan Developer award, Awwwards), "Mandate", "Approach", "Credits" (Client Lightship RV; Creative Director Dust Leblanc).
- Isi detail tiap section tidak tercatat (hanya judul section dan kredit di atas yang teramati).
- Area gambar dengan tombol "Next →" (tidak diklik).
- "Next Project: The Drake Hotel ©2025 Hospitality Toronto, Canada".

### 7.16 Store eksternal (tessamercerworks.example)
- Store adalah situs eksternal https://tessamercerworks.example — BUKAN bagian dari tessamercerworks.example. Di replika, store.html adalah halaman terpisah dengan catatan jujur bahwa ini situs eksternal.
- Header toko (verbatim): "Tessa Mercer Works Store®", "Ships Worldwide", "Open 24/7", "New collection Spring — 2024".
- 11 produk (nama + harga seperti di bawah; situs menulis harga secara literal dengan kode mata uang, mis. "$30.00 USD" — di build, harga ditulis "$30.00" saja, tanpa kode ISO; lihat catatan jujur di bawah):
  1. Black Oversized Tote Bag — $30.00
  2. Pros de l'internet Sand Hat — $25.00
  3. Pros de l'internet Sea foam T-Shirt — $30.00 (Out of stock)
  4. Summer Breeze Ivy T-Shirt — $30.00
  5. Cotton Socks — $20.00
  6. Summer Breeze Brass T-Shirt — $30.00
  7. Pros de l'internet White T-Shirt — $30.00 (Out of stock)
  8. Black Hooded Sweatshirt — $90.00
  9. Blue Ribbed Knit Beanie Hat — $20.00 (Out of stock)
  10. Black Plain Knit Beanie Hat — $20.00 (Out of stock)
  11. Dynasty Ring — $66,666.00
- Banner cookie toko (berbeda dari situs utama, tidak diklik): "We value your privacy" — "We and our partners use cookies and other technologies to improve your experience, measure performance, and tailor marketing.", tombol "Accept", "Decline", "Manage preferences", link "Privacy Policy".
- Halaman produk, bag/cart, dan checkout store tidak dibuka — tidak tercatat.

### 7.17 Halaman 404
- Visual: grid isometrik putih + figur kecil berjalan yang terpotong.
- Judul (verbatim, huruf serif besar): "Page Not Found".
- Teks untuk /en/pricing (verbatim): "The page you are looking for could not be found." + "← Back to homepage" (URL tetap /en/pricing).
- Gerakan figur berjalan: tidak tercatat.

### 7.18 Dialog cookie (situs utama)
- Dialog hitam kanan bawah di setiap halaman, tidak diklik.
- Heading (verbatim): "We use cookies!".
- Teks (verbatim): "Hi, this website uses essential cookies to ensure its proper operation and tracking cookies to understand how you interact with it. The latter will be set only after consent."
- Link (verbatim): "Let me choose"; tombol (verbatim): "Accept All" dan "Accept Necessary"; link (verbatim): "privacy policy".
- Footer juga punya tombol "Cookie preferences" dan tombol "Newsletter ↓" yang terlipat — keduanya tidak diklik, dan tidak ada form newsletter yang terlihat.

## 8. KOMPONEN & INTERAKSI

- Loader: layar hitam penuh di setiap halaman (lihat §8A baris 1–2).
- Hero film: panel film bergerak, bukan elemen `<video>` yang teramati (lihat §8A baris 3).
- Section muncul saat scroll (lihat §8A baris 4).
- Dialog cookie: muncul di setiap halaman (lihat §8A baris 5); tombol "Accept All" / "Accept Necessary" menutup dialog di replika; "Let me choose" / "Cookie preferences" tidak dibuka saat observasi.
- Filter Work: tidak diklik saat observasi; di replika hanya mengganti status aktif visual.
- Tombol "Watch film" (Agency [01:11], Careers Panama): tidak diklik/diputar; di replika sebagai panel berlabel dengan tombol play dan durasi, bukan video.
- Tombol "Next →" Lightship: tidak diklik; di replika hanya menampilkan catatan.
- "Newsletter ↓": terlipat, tidak diklik; di replika hanya status visual.
- Link "Français", "Tessa Mercer Works Scroll", "Annual trips", "Dynasty", "Privacy": tidak dibuka; di replika sebagai tautan berlabel "#".
- Tidak ada form di halaman Contact — jangan buat form.
- Tidak ada halaman pricing — jangan buat pricing.html.
- Harga: tulis "$" saja. Situs menulis literal "USD" di toko eksternalnya ("30 USD", "$30.00 USD") — di build, tulis harga toko sebagai "$30.00" saja; JANGAN tulis "USD" di file build manapun (HTML/CSS/JS).
- Video: TIDAK ada elemen `<video>` yang teramati — jangan buat tag `<video>` di build; film sebagai panel berlabel dengan tombol play, durasi, dan catatan jujur.
- Foto asli diganti panel placeholder berlabel.
- Efek hover, efek scroll detail, dan gerakan figur 404: tidak tercatat — tidak diuji.

### §8A: Animasi / gerakan

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Loader overlay layar hitam penuh "Tessa Mercer Works®" di setiap halaman | Load halaman | Layar hitam penuh dengan "Tessa Mercer Works®" huruf serif putih di tengah menutupi konten sampai hilang | tidak tercatat | V |
| 2 | Teks scrambling/glitching di loader yang berubah menjadi frasa | Load halaman | Baris teks berputar cepat, glitching/scrambled, lalu berubah menjadi frasa seperti "Digital-First Design", "Digital-First Agency", dan "Based in Montreal, Canada" | tidak tercatat | V |
| 3 | Film hero berganti frame dan warna (merah/biru) antar kunjungan, melebar menjadi full-bleed saat scroll | Load halaman / scroll | Frame hero berbeda di kunjungan berbeda (wajah merah, close-up biru, blok pixel di mata); film melebar menjadi full-bleed saat scroll | tidak tercatat | V |
| 4 | Section muncul saat scroll (featured work, daftar proyek, agency/capabilities, Extras) | Scroll | Section muncul saat masuk viewport saat scroll | tidak tercatat | V |
| 5 | Dialog cookie hitam muncul kanan bawah di setiap halaman | Load halaman | Dialog "We use cookies!" muncul di kanan bawah setelah load | 0.35s ease (modal cookie consent — --cc-modal-transition-duration: .35s di CSS) | V |
| 6 | Tombol "Watch film" Agency "[01:11]" di samping "Manifesto" | Klik tombol | Memutar film manifesto (tidak diputar saat observasi) | tidak tercatat | B |
| 7 | Tombol "Watch film" Careers untuk film trip Panama | Klik tombol | Memutar film trip Panama (tidak diputar saat observasi) | tidak tercatat | B |
| 8 | Kontrol "Next →" pada area gambar case study Lightship | Klik tombol | Berganti ke gambar berikutnya (tidak diklik saat observasi) | tidak tercatat | B |
| 9 | Filter Work (All 47, Branding 15, Digital 46, Experience 34, E-commerce 07, Content 10) | Klik filter | Mengubah daftar proyek yang ditampilkan (tidak diklik saat observasi) | tidak tercatat | B |
| 10 | Kontrol "Newsletter ↓" yang terlipat di footer | Klik kontrol | Membuka form/panel newsletter (tidak diklik; tidak ada form newsletter yang terlihat) | tidak tercatat | B |
| 11 | Panel "Let me choose" / tombol "Cookie preferences" | Klik link/tombol | Membuka panel pilihan cookie (tidak diklik saat observasi) | tidak tercatat | B |
| 12 | Figur kecil berjalan di halaman 404 (grid isometrik putih) | Load halaman | Figur berjalan di grid isometrik (gerakan tidak tercatat) | tidak tercatat | B |
| 13 | Efek hover / efek scroll pada kontrol yang tidak diuji | Hover / scroll | Tidak diuji saat observasi | tidak tercatat | B |
| 14 | Counter animasi (angka menghitung naik) | Scroll / load halaman | Tidak ada counter animasi yang diukur atau dikonfirmasi | tidak tercatat | X |
| 15 | Marquee / carousel / kata berputar | Scroll / load halaman | Tidak ada marquee, carousel, atau efek kata berputar yang diukur atau dikonfirmasi | tidak tercatat | X |
| 16 | Video autoplay / elemen `<video>` | Load halaman / klik play | Tidak ada elemen `<video>`, autoplay, tombol play, atau durasi video yang teramati di daftar elemen yang bisa diakses | tidak tercatat | X |

Terdokumentasi: 5 gerakan. Belum teramati: 11 gerakan/elemen.

## 9. ALUR

- Tidak ada alur form/keranjang/checkout di situs utama: Contact TIDAK punya form (hanya email/telepon/alamat).
- Alur navigasi: header/footer → Work / Agency / Careers / Store (eksternal) / Let's talk (Contact) / Blog.
- Alur store eksternal (bag/cart/checkout): tidak dibuka — tidak tercatat; di replika tombol "Buy now" hanya tautan berlabel, tidak ada checkout.
- Alur cookie: dialog muncul → "Accept All" / "Accept Necessary" menutup dialog (di replika); "Let me choose" tidak dibuka.

## 10. RESPONSIF

- Hanya desktop yang teramati (viewport 1919×998 pada laporan batch; observasi Tessa Mercer Works 07:20–07:31 UTC).
- Layout mobile/tablet dan perilaku responsif apa pun: tidak terverifikasi — tidak tercatat. Replika memakai layout responsif dasar (kolom menumpuk di layar sempit) sebagai pilihan build.
- Versi Prancis ("Français"): tidak dibuka — tidak tercatat.

## 11. YANG TIDAK ADA

- Tidak ada halaman pricing (/en/pricing = 404).
- Tidak ada halaman About mandiri (/about redirect ke /agency).
- Tidak ada halaman Store di situs utama (/en/store = 404; Store adalah situs eksternal).
- Tidak ada form di halaman Contact.
- Tidak ada form newsletter yang terlihat (hanya tombol "Newsletter ↓" yang terlipat).
- Tidak ada elemen `<video>` yang teramati di daftar elemen yang bisa diakses.
- Tidak ada harga layanan, biaya proyek, atau gaji di situs utama.
- Tidak ada marquee, carousel, counter animasi, atau kata berputar yang terkonfirmasi.
- Tidak ada pop-up atau modal lain selain dialog cookie.

## 12. YANG BELUM PASTI (anomali & hal yang perlu dicek ulang)

- **ANOMALI — redirect bahasa:** homepage berbahasa Inggris redirect ke /en (https://tessamercerworks.example → https://tessamercerworks.example).
- **ANOMALI — tidak ada pricing:** TIDAK ada halaman pricing; /en/pricing = 404 ("Page Not Found" — "The page you are looking for could not be found.").
- **ANOMALI — /about redirect:** /about redirect ke /agency.
- **ANOMALI — /en/store = 404:** Store adalah situs eksternal https://tessamercerworks.example (11 produk); /en/store di situs utama adalah 404.
- **ANOMALI — Contact tanpa form + area putih kosong:** Contact TIDAK punya form (hanya email/telepon/alamat) + teks kontak ada di data halaman tapi screenshot menampilkan area putih kosong (hanya header dan dialog cookie). Apakah ini masalah loading/reveal belum terverifikasi.
- **ANOMALI — loader di setiap halaman:** layar hitam penuh "Tessa Mercer Works®" + teks scrambling/glitching yang berubah menjadi frasa ("Digital-First Design" dll.) — homepage masih berputar saat pembacaan pertama, hilang setelah menunggu ~6 detik; durasi persis tidak tercatat. Di Careers dan halaman lain masih hitam setelah sekitar 4–5 detik.
- **ANOMALI — hero adalah film bergerak:** frame wajah merah/biru, blok pixel di mata — replika sebagai panel berlabel, bukan video; tidak ada elemen `<video>` yang teramati.
- **ANOMALI — tombol "Watch film" [01:11] di Agency dan film trip Panama di Careers (tidak diputar).**
- **ANOMALI — 404 memakai visual grid isometrik putih + figur berjalan.**
- **ANOMALI — harga toko:** situs menulis literal "USD" di toko eksternalnya ("30 USD", "$30.00 USD") — di build, harga toko ditulis "$30.00" saja; JANGAN tulis "USD" di file build.
- Statistik yang teramati: 47 proyek, 287 award, tim 28 orang; Awwwards "7 Agency of the Year", "79 Site of the Day".
- Tidak terverifikasi: layout mobile; versi Prancis; video "Watch film" dan kontrol "Next" Lightship; kontrol "Newsletter ↓" dan "Cookie preferences"; halaman detail pekerjaan individual, halaman artikel blog individual, dan 46 halaman case-study lainnya; link eksternal "Tessa Mercer Works Scroll", "Annual trips", "Dynasty"; isi halaman Privacy; halaman produk, bag/cart, dan checkout store; durasi persis preloader, video hero, dan animasi; teks lengkap manifesto Agency; nama anggota tim dan founder; judul 4 artikel "Articles" lainnya di Extras; daftar lengkap 47 proyek; judul artikel blog Agu 2023 dan Jan 2023; 7 dossier lainnya.
