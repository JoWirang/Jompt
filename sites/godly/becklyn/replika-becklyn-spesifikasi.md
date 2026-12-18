# SPESIFIKASI REPLIKA — Threadline East (threadlineeast.example)
# URL: https://threadlineeast.example (redirect ke /en untuk versi Inggris)
# JENIS SITUS: Portfolio / company profile (agensi digital — design-driven tech agency, Stuttgart/Ludwigsburg)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch live site + search-indexed content).
# Fase 0: 22 Nov 2026, 21:20–21:44 WIB (browser, batch Godly 2).
# Catatan: TIDAK ADA nilai hex atau nama font yang dipublikasikan situs ini atau Godly,
# dan TIDAK ADA analisis pihak ketiga yang melaporkan hex/font untuk situs ini.
# Semua hex di bawah ini adalah PERKIRAAN VISUAL untuk keperluan replika, bukan nilai
# dari stylesheet — ditandai di tiap tempat muncul. Tidak ada nama font yang diklaim.
# Sumber: ~/workspace/handoff-tole-98-sites/godly/18-becklyn/prompt.md (catatan Fase 1 Tole)
# dan ~/workspace/replika-website-tole/godly-fase-0-batch2-2026-11-22.md (Fase 0, §7 Threadline East).
# KONFLIK SUMBER: catatan Tole (text fetch) dan Fase 0 (browser live) berbeda pada tema,
# paragraf intro hero, paragraf About, dan daftar nav — semuanya dicatat di section 12.
# Build mengikuti FASE 0 (observasi live langsung, paling baru) pada setiap konflik.

---

## 1. IDENTITAS
- Nama situs: Threadline East
- URL: https://threadlineeast.example — redirect ke /en (versi Inggris). Default situs adalah bahasa Jerman; versi Inggris ada di /en.
- JENIS SITUS: Portfolio / company profile — agensi digital (design-driven tech agency). Pembuat: Threadline East GmbH, Ludwigsburg near Stuttgart, Germany. Headless builds — Contentful Gold Partner; interfaces termasuk Contentful, Commercetools, Emporix, Search.io, Hubspot, Talon One, Cloudinary, Microsoft Dynamics, SAP, Oracle, Salesforce, Bynder, Fact Finder (per catatan Tole; daftar ini adalah klaim profil/teknologi, bukan konten halaman yang ditiru verbatim).
- Judul halaman (title tag): tidak tercatat di kedua sumber — lihat section 12.
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026; Fase 0: 22 Nov 2026, 21:20–21:44 WIB.
- Sumber observasi: catatan Fase 1 Tole ditulis dari full text/DOM fetch halaman home Jerman + konten terindeks mesin pencari untuk versi /en, /about, dan /services, ditambah profil Sortlist; Fase 0 dari pembukaan live site di browser (homepage /en, About, Blog/Seek+Find).
- Catatan galeri: entri Godly mengkurasi Threadline East (filter animation, custom-cursor; crawl Jan 2026); detail page Godly tidak bisa dibuka 22 Nov 2026 (fetch timeout) dan Godly kini redirect ke Recent (recent.design) — tidak ada skor atau deskripsi Godly yang diklaim.

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page), bukan satu halaman. BUKAN single-page — generation prompt format lama Tole yang menyuruh rebuild sebagai single-page adalah instruksi format lama, bukan arsitektur situs asli; aturan Moy melarang mengubah arsitektur.
- Bahasa: Jerman (default) dan Inggris (/en). Switch bahasa DE/EN ada dan teramati live di Fase 0; redirect ke /en teramati. Replika pada pass ini membangun versi INGGRIS (/en).
- Nav atas (Fase 0, browser live — build mengikuti ini): Intro, About, Solutions, Cases, Blog (Seek+Find), Contact. Catatan Tole (text fetch) hanya mencatat lima item — "Intro", "About", "Solutions", "Cases 20", "Blog" — tanpa "Contact"; lihat section 12 (konflik).
  - "Cases 20": angka 20 adalah case count, ditampilkan sebagai badge pada item nav "Cases" (per catatan Tole; Fase 0 tidak menyebut badge — lihat section 12).
  - "Blog" berlabel "Seek+Find" di Fase 0 (Blog (Seek+Find)).
- Halaman utama + URL:
  - Homepage: https://threadlineeast.example (redirect dari https://threadlineeast.example) — halaman utama yang ditiru dulu.
  - About: /en/about — heading "We are Threadline East."
  - Cases: halaman indeks Cases (URL persis tidak tercatat — lihat section 12); nav badge menunjukkan total 20 cases.
  - Blog (Seek+Find): halaman blog; heading "Seek+ Find"; post pertama tercatat (lihat §7.8).
  - Solutions/Services: /services (per catatan Tole) — daftar services 00–06 juga tampil di homepage.
  - Contact: item nav "Contact" (Fase 0); halaman kontak terpisah tidak tercatat — kontak di replika adalah blok "Seek+ Find" di footer (lihat §7.7); lihat section 12.
- Urutan replikasi (per Fase 0): homepage, About, Cases. Pada pass ini yang dibangun: homepage (index.html), About (about.html), Cases (cases.html). Blog, halaman Services terpisah, dan halaman Contact terpisah TIDAK dibangun pada pass ini (isi tidak tercatat cukup — lihat section 12); tautan nav ke halaman tersebut memakai href "#" dengan komentar penjelas.
- Halaman login/paywall: tidak ada login/paywall yang teramati.
- Sifat konten: marketing/portfolio STATIS; tidak ada video yang terlihat di homepage (Fase 0); tidak ada live data (harga, stok, feed) yang teramati. Tema: GELAP sebagai default dengan tombol toggle Dark/Light EKSPLISIT (Fase 0) — lihat section 12 (konflik dengan deskripsi "light editorial" di catatan Tole). Bahasa: Jerman dan Inggris.

## 3. PALET WARNA
- TIDAK ADA hex yang dipublikasikan situs ini atau Godly, dan TIDAK ADA analisis pihak ketiga yang melaporkan hex untuk situs ini. Semua nilai di bawah adalah PERKIRAAN VISUAL untuk replika — bukan nilai dari stylesheet, bukan third-party reported (tidak ada pihak ketiga yang melaporkan).
- Latar default: gelap (tema gelap sebagai default, per Fase 0) — perkiraan visual: near-black/charcoal gelap ±#111111.
- Teks utama: terang di atas latar gelap — perkiraan visual: near-white ±#f2f2f2.
- Teks sekunder/label: abu menengah — perkiraan visual: ±#9a9a9a.
- Garis pemisah: abu sangat gelap — perkiraan visual: ±#2a2a2a.
- Mode terang (via toggle Dark/Light): latar terang — perkiraan visual: ±#f5f5f3; teks gelap — perkiraan visual: ±#111111. Nilai mode terang TIDAK teramati rinci — lihat section 12.
- Warna aksen: TIDAK ADA warna aksen yang diklaim di kedua sumber. Jangan tambah warna aksen terang. Visual weight halaman berasal dari tipografi dan imagery case, bukan colour blocking (per catatan Tole).
- Foto/gambar berhak cipta: imagery case tidak bisa disalin mentah — replika memakai stand-in gradien gelap dan mencatatnya sebagai perbedaan di laporan verifikasi.

## 4. TIPOGRAFI
- TIDAK ADA nama font yang dipublikasikan situs ini atau Godly; TIDAK ADA analisis pihak ketiga yang melaporkan nama font. Jangan karang nama font komersial. Replika memakai system sans stack netral.
- Karakter tipe (per catatan Tole): headline besar berupa plain sans statement ("We transform ideas into Websites."); label section kecil dan uppercase ("Cases – Insights & Results", "Our Services & Solutions"); body copy plain dan faktual.
- Berat font: TIDAK tercatat di kedua sumber — jangan klaim light/regular/medium/bold sebagai hasil observasi. Replika memakai weight 500 untuk headline dan 400 untuk body sebagai pendekatan, dan menandainya sebagai pendekatan di laporan verifikasi.
- Alignment: headline dan teks rata kiri (seperti tercatat dari struktur fetch; alignment eksplisit tidak diverifikasi visual — lihat section 12).
- Radius sudut: tidak tercatat. Bayangan: tidak tercatat. Garis pemisah: hairline tipis antar section/row (pendekatan dari pola numbered list).

## 5. LAYOUT UMUM
- Layout editorial agensi yang bersih: satu kolom tengah dengan padding sisi, section bertumpuk vertikal dari atas ke bawah (header → hero → cases → services → partners → team teaser → footer kontak).
- Case cards: kartu dengan judul, discipline tags, dan deskripsi satu baris; imagery case-led di atas/di dalam kartu (gaya fotografi tidak bisa diperiksa dari text fetch — lihat section 12).
- Services: numbered list 00–06, tiap baris berupa tautan ke halamannya sendiri.
- Footer: TANPA kolom footer konvensional (Fase 0) — satu baris/daftar tautan, bukan kolom-kolom.
- Konsistensi: device penomoran (00–06) dan discipline tags (Design / Engineering / Marketing) berulang di home dan services; daftar services yang sama juga muncul di halaman About (per catatan Tole §4).

## 6. URUTAN SECTION PER HALAMAN
### Homepage /en (atas ke bawah)
1. Header / nav: wordmark "Threadline East", nav Intro, About, Solutions, Cases 20, Blog (Seek+Find), Contact; switch bahasa DE/EN; toggle Dark/Light.
2. Hero: heading "We transform ideas into Websites." + paragraf intro (versi Fase 0) + tautan "More about us".
3. Cases: heading "Cases – Insights & Results" + empat case cards (ditix, Neohaus, Creditplus, Wir sind Süden) + tautan "To all cases".
4. Services & Solutions: heading "Our Services & Solutions" + numbered list 00–06 + paragraf penutup.
5. Partners, Clients, Friends: heading "Partners, Clients, Friends." (isi daftar tidak tercatat).
6. Team teaser: heading "Meet the team" + tautan "Meet everyone".
7. Footer / kontak: heading "Seek+ Find" + "hello@threadlineeast.example" + "07141 4888 660" + baris tautan footer (Certifications, Privacy, Imprint, Instagram, LinkedIn, Seek + Find).
8. Banner cookie Usercentrics: heading "First things first." (muncul di atas halaman; tidak ada yang diterima).
### About /en/about (atas ke bawah)
1. Header / nav (sama seperti homepage).
2. Heading "We are Threadline East." + paragraf intro (versi Fase 0).
3. Sub-heading "This is us." / "Turning complexity into visual clarity."
4. Team: tiga anggota tercatat (Marvin, Anni, Thomas) dengan kutipan satu baris.
5. Prinsip: "Interdisciplinarity is at the core of our approach at Threadline East. …"
6. Services list (00–06, judul saja sebagai tautan — per catatan Tole daftar yang sama muncul di About).
7. Footer / kontak (sama seperti homepage) + banner cookie.
### Cases — halaman indeks (atas ke bawah)
1. Header / nav (sama seperti homepage).
2. Heading "Cases – Insights & Results" + empat case tercatat (ditix, Neohaus, Creditplus, Wir sind Süden) dengan tags dan deskripsi yang sama seperti di homepage.
3. Catatan bahwa total ada 20 cases (badge nav "Cases 20"); 16 case lainnya TIDAK tercatat — lihat section 12.
4. Footer / kontak (sama seperti homepage) + banner cookie.
### Blog (Seek+Find) — TIDAK dibangun pada pass ini
- Heading "Seek+ Find"; post pertama "Unic x Threadline East - Two paths become one", 17.09.2025 (per Fase 0). Isi halaman blog selebihnya tidak tercatat — lihat section 12.

## 7. PER SECTION
### 7.1 Header / nav (semua halaman)
- Kiri: wordmark "Threadline East".
- Tengah: tautan nav dalam urutan ini (Fase 0): "Intro", "About", "Solutions", "Cases" (dengan badge "20"), "Blog" (Seek+Find), "Contact".
  - "Intro" menaut ke hero homepage; "About" ke /en/about; "Solutions" ke section Services di homepage; "Cases" ke halaman Cases; "Blog" ke halaman Blog (tidak dibangun — href "#" dengan komentar); "Contact" ke blok kontak footer (#contact).
- Kanan: switch bahasa "DE / EN" (EN aktif di versi Inggris; DE menaut ke versi Jerman yang tidak dibangun pada pass ini — href "#" dengan komentar) dan tombol toggle Dark/Light eksplisit (fungsional di replika: mengganti tema gelap/terang).
- Perilaku header saat scroll (fixed? menyusut? hilang?) TIDAK tercatat di kedua sumber — lihat section 12.
- Tidak ada: kolom pencarian, ikon keranjang/akun, tombol CTA di header.

### 7.2 Hero (homepage)
- Heading (verbatim, keadaan akhir yang bisa dibaca): "We transform ideas into Websites."
- Perangkat rotating word: catatan Tole menyebut headline memakai satu kata yang di-swap/ditekankan (rotating word) — TAPI kata-kata alternatifnya TIDAK tercatat, dan Fase 0 mencatat headline sebagai teks statis. Build menampilkan headline statis final; JANGAN mengarang kata rotasi — lihat section 12.
- Paragraf intro (verbatim — VERSI FASE 0, build mengikuti ini): "Hi, we are Threadline East. As a design-driven tech agency, we strive to combine innovative technologies with strong aesthetics to craft digital products that users love. We are passionate about what we do – and we do it well."
  - KONFLIK: catatan Tole mencatat versi Inggris yang LEBIH PANJANG (terjemahan dari Jerman): "Hi, we are Threadline East. As a design-driven tech agency, we strive to combine innovative technologies with creative approaches. Together, we create digital products and customer experiences that generate relevance, resonance and results. Our interdisciplinary team is based in Ludwigsburg near Stuttgart and forms the foundation for everything we do." — versi panjang ini TIDAK dibangun; dicatat di section 12. Teks Jerman aslinya (per Tole): "Hi, wir sind Threadline East. Als Design-Driven Tech Agency ist es unser Anspruch, innovative Technologien mit kreativen Ansätzen zu verbinden. Gemeinsam erschaffen wir digitale Produkte und Customer Experiences, die Relevanz, Resonanz und Resultate erzeugen. Unser interdisziplinäres Team hat seinen Sitz in Ludwigsburg bei Stuttgart und bildet die Basis für all unser Tun."
- Tautan/CTA di bawah intro (per Tole): "More about us" (Jerman: "Mehr über uns") — menaut ke About.
- TIDAK ADA tombol CTA lain di hero; TIDAK ADA subhead terpisah selain paragraf intro di atas.
- TIDAK ADA foto hero yang tercatat; tidak ada statistik/angka di hero.

### 7.3 Cases (homepage + halaman Cases)
- Heading (verbatim, versi Inggris per Tole): "Cases – Insights & Results" (Jerman: "Cases – Einblicke & Ergebnisse").
- Empat case cards, masing-masing: judul + discipline tags + deskripsi satu baris persis (verbatim, versi Inggris per Tole):
  - "ditix" — "A Platform for Ticketing & Event Management." — tags: Engineering, Design.
  - "Neohaus" — "Brand, Configurator & Website for a Concept House," — tags: Design, Engineering, Marketing. (Koma di akhir dipertahankan apa adanya seperti tercatat.)
  - "Creditplus" — "A Website as a Living System for Customer Experience." — tags: Design, Engineering, Marketing (as indexed — per catatan Tole).
  - "Wir sind Süden" — "A Digital Experience Platform for Baden-Württemberg." — tags: Design, Engineering.
- Deskripsi Jerman (per Tole, untuk arsip): ditix "Eine Plattform für Ticketing & Event-Management."; Neohaus "Marke, Konfigurator & Website für ein Konzepthaus."; Creditplus "Eine Website als lebendiges System für Customer Experience."; Wir sind Süden "Eine Digital Experience Plattform für Baden-Württemberg."
- Imagery tiap case: ada (case-led) tapi TIDAK bisa diperiksa visualnya dari text fetch — gaya fotografi tidak diklaim; replika memakai stand-in.
- Tautan di bawah daftar (per Tole): "To all cases" (Jerman: "Zu allen Cases") — menaut ke halaman Cases.
- Duplikasi kartu case di fetch Tole adalah artefak loop/marquee di DOM, bukan konten ganda — JANGAN menduplikasi kartu di replika.

### 7.4 Services & Solutions (homepage; daftar yang sama juga di About)
- Heading (verbatim, versi Inggris per Tole): "Our Services & Solutions" (Jerman: "Unsere Services & Solutions").
- Numbered list 00–06; tiap baris adalah tautan ke halamannya sendiri (halaman detail service TIDAK dibangun — href "#" dengan komentar). Judul + deskripsi persis (verbatim, versi Inggris per Tole):
  - "00" — "Overview" — "Solutions & Services Portfolio"
  - "01" — "Business Applications" — "Tailored software for business solutions" (Jerman: "Maßgeschneiderte Software für Business-Anwendungen")
  - "02" — "Modern Websites" — "Modern websites für brand and marketing experiences" (kata "für" dipertahankan apa adanya seperti tercatat di catatan Tole; Jerman: "Moderne Websites für Marken- und Marketing Erlebnisse")
  - "03" — "Customer Experiences" — "Visions and concepts for holistic digital worlds of experience" (Jerman: "Visionen und Konzepte für ganzheitliche digitale Erlebniswelten")
  - "04" — "Product Configurators" — "Digital Wizards and configurators for partial applications" (Jerman: "Wizards und Konfiguratoren für digitale Teilanwendungen")
  - "05" — "Mobile Apps" — "Native applications for iOS and Android" (Jerman: "Native Anwendungen für iOS und Android")
  - "06" — "Modern Commerce" — "E-commerce solutions for modern shop experiences" (Jerman: "E-Commerce Lösungen für moderne Shop-Erlebnisse")
- Paragraf penutup (verbatim, versi Inggris per Tole — hanya kalimat pertama yang tercatat dalam bahasa Inggris): "As a digital agency, we combine strategic thinking with a keen sense for outstanding design and innovative technology."
  - Teks Jerman lengkapnya (per Tole): "Als Digitalagentur verbinden wir strategisches Denken mit einem Gespür für hervorragendes Design und innovativer Technologie. Wir glauben daran, dass digitale Produkte dann stark sind, wenn sie klar auf echte Bedürfnisse einzahlen – funktional, visuell und im Detail durchdacht. Dabei behalten wir immer das große Ganze im Blick: Marken, Menschen – und den Business Impact." — kalimat Inggris lanjutannya TIDAK tercatat; jangan lengkapi karangan.

### 7.5 Partners, Clients, Friends (homepage)
- Heading (verbatim): "Partners, Clients, Friends."
- Isi daftar (nama partner/klien) TIDAK muncul sebagai teks di fetch Tole — TIDAK tercatat. Di replika hanya heading + penanda; JANGAN mengarang nama partner sebagai teks (rekomendasi audit format lama Tole untuk "render partner names as real text" DITOLAK oleh aturan Moy — itu bukan situs asli).

### 7.6 Team teaser (homepage)
- Heading (verbatim): "Meet the team"
- Tautan (per Tole): "Meet everyone" (Jerman: "Alle kennenlernen") — menaut ke About.
- Anggota tim TIDAK ditampilkan di teaser homepage (hanya di About) — jangan tambah.

### 7.7 Footer / kontak (semua halaman)
- Heading kontak (verbatim, per Tole): "Seek+ Find"
- Kontak (verbatim): "hello@threadlineeast.example", "07141 4888 660".
- Baris tautan footer (Fase 0 — TANPA kolom, satu daftar): "Certifications", "Privacy", "Imprint", "Instagram", "LinkedIn", "Seek + Find".
  - Perhatikan ejaan: heading kontak adalah "Seek+ Find" (tanpa spasi sebelum +), sedangkan tautan footer tercatat sebagai "Seek + Find" (dengan spasi di kedua sisi +) — keduanya dipertahankan seperti tercatat di masing-masing sumber.
- Baris copyright / tahun / kredit ("CRAFTED BY …"): TIDAK tercatat di kedua sumber — jangan dibuat.
- Alamat kantor: Ludwigsburg near Stuttgart (disebut di copy intro Jerman/Tole) — alamat jalan/nomor TIDAK tercatat; jangan tambah.

### 7.8 Blog (Seek+Find) — TIDAK dibangun pada pass ini
- Heading (verbatim, Fase 0): "Seek+ Find"
- Post pertama (verbatim, Fase 0): "Unic x Threadline East - Two paths become one", tanggal "17.09.2025".
- Post lain, isi halaman blog, dan arsip TIDAK tercatat — lihat section 12.

### 7.9 About — "We are Threadline East." (/en/about)
- Heading (verbatim): "We are Threadline East."
- Paragraf intro (verbatim — VERSI FASE 0, build mengikuti ini): "Behind Threadline East are people who design, develop, think, question – and together make great digital products. People with a passion for details, high standards and honest communication."
  - KONFLIK: catatan Tole mencatat varian berbeda: "Behind Threadline East are people who design, develop, think, question – and together make great digital products possible. We are not just a team, but many perspectives that complement each other." — varian Tole TIDAK dibangun; dicatat di section 12.
- Sub-heading (verbatim, per Tole): "This is us." / "Turning complexity into visual clarity."
- Anggota tim dengan kutipan satu baris (verbatim, per Tole):
  - "Marvin" — "User Interface Designer" — "Designing impact by using insights."
  - "Anni" — "User Experience Designer" — (kutipan tidak tercatat)
  - "Thomas" — "Full Stack Engineer" — "Developing digital products with passion."
- Prinsip (verbatim, per Tole): "Interdisciplinarity is at the core of our approach at Threadline East. In our projects, people from strategy, design, engineering, marketing and project management work closely together."
- Daftar services 00–06 (judul saja sebagai tautan) juga muncul di halaman About (per Tole §4); deskripsi tidak diulang di About.
- Jumlah total anggota tim, foto tim, dan isi About selebihnya TIDAK tercatat — lihat section 12.

### 7.10 Services page (/services) — TIDAK dibangun pada pass ini
- Yang tercatat dari search-indexed content (per Tole): eyebrow "Exploring Digital Future. Together."; heading "We create Digital Products and Experiences. For People."; copy "We are interdisciplinary and diverse, yet we have one goal: We think in solutions and combine human with innovative & digital. That's how we create unique digital experiences."; tiga pilar: "Customer Experience" — "We conceive and design worlds of experience that connect people with brands, products or other people."; "Product Engineering" — "We develop digital products and platforms with a holistic understanding of software."; "Digital Growth" — "We make brands and products digitally successful… We analyze target groups and usage behavior; and monitor visibility on Google, Bing or Ecosia. We plan extensive performance marketing campaigns and roll them out on Instagram, Google or TikTok, for example."; catatan partner "Some projects are being realised with our partner platform … And then there is Mayd. (It's worth checking the cases.)" dan "Partners, Clients, Friends."
- Isi ini TIDAK dibangun pada pass ini (halaman Services terpisah di luar urutan replikasi Fase 0: homepage, About, Cases) — dicatat di sini supaya tidak hilang, dan di section 12.

### 7.11 Banner cookie Usercentrics (semua halaman)
- Banner cookie Usercentrics muncul (Fase 0); heading (verbatim): "First things first."
- TIDAK ADA yang diterima saat observasi (Fase 0). Isi body banner dan label tombolnya TIDAK tercatat — replika menampilkan banner dengan headingnya saja + penanda; JANGAN simulasikan persetujuan (jangan buat tombol Accept yang berfungsi seolah-olah persetujuan terjadi, dan jangan tambah teks body karangan).

## 8. KOMPONEN & INTERAKSI
- Toggle Dark/Light: tombol eksplisit (Fase 0), fungsional di replika — mengganti tema gelap (default) ↔ terang. Perilaku persis tombol di situs asli (label tombol, ikon, posisi) TIDAK tercatat rinci — label replika "Dark / Light" adalah pendekatan; lihat section 12. Toggle TIDAK menyimpan preferensi secara permanen di replika (perilaku penyimpanan tidak teramati).
- Switch bahasa DE/EN: switch eksplisit (Fase 0); EN aktif di replika ini. Halaman Jerman TIDAK dibangun pada pass ini.
- Nav badge "Cases 20": angka 20 adalah case count (per Tole).
- Rotating-word hero: diklaim Tole sebagai device headline; kata alternatif dan durasi TIDAK tercatat; Fase 0 mencatat headline statis. Replika menampilkan headline final statis "We transform ideas into Websites." — TIDAK ada animasi rotasi (jangan bekukan atau karang kata transien).
- Custom cursor / animasi (alasan Godly memfilter situs ini di animation/custom-cursor): TIDAK terverifikasi di kedua observasi (Tole §2: "not observable from a text fetch"). TIDAK dibangun — rekomendasi audit format lama Tole untuk menambah custom cursor DITOLAK oleh aturan Moy.
- Case cards: kartu dengan judul + tags + deskripsi satu baris; tiap kartu adalah tautan (detail case TIDAK dibangun — href "#" dengan komentar). Hover state TIDAK tercatat — jangan klaim perilaku hover tertentu.
- Numbered service rows (00–06): tiap baris tautan ke halamannya sendiri; hover state TIDAK tercatat.
- Partners strip: heading saja (isi tidak tercatat).
- Banner cookie: tampil; tidak ada interaksi persetujuan yang disimulasikan.
- State komponen: empty/no-data, loading, error, hover sistematis — TIDAK tercatat di kedua sumber. Filter/sort/search, pagination, "load more", infinite scroll — TIDAK ada yang tercatat.
- Animasi scroll/hover lain: TIDAK tercatat; jangan tambah.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 8 gerakan. Belum teramati: 7 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Toggle Dark/Light (via panel service) | klik "light" di panel service | Seluruh halaman terbalik sekaligus: latar hitam → putih, teks putih → hitam; foto tim dan kartu blog tidak berubah; pill toggle berbalik sehingga "light" terisi hitam; tidak ada fade bertahap yang tertangkap | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 2 | Rotating-word hero | waktu (otomatis) | Kata terakhir "We transform ideas into …" berputar: "Insights." → "Conversations." → "Apps." → "Platforms." → "Experiences." — dengan jeda kosong sesaat (kata menghilang sebelum kata berikutnya muncul); 661/213.120 pixel halaman yang di-sample berubah dalam 4 detik, konsisten dengan satu kata yang berubah | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 3 | Panel service-navigation | klik "…" ("Service Navigation", kanan bawah) | Panel gelap membuka di kanan bawah berisi "Talky talky or chatty chatty?", email/telepon, toggle dark/light, dan DE/EN; lengkap di tampilan langsung setelah klik | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 4 | Carousel tim | klik "Nächste" (next) | Strip tim horizontal bertranslasi ke kiri sekitar 2–3 orang (mis. Christoph/Marvin/Jana/Anni/Jakob → Marlon/Mike/Christoph/Marvin/Jana terlihat) | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 5 | Dialog cookie Usercentrics | load (otomatis) | Dialog ("Cookie yes or no?") muncul di atas hero; "Adjust cookies" membuka panel settings (Essential on, Marketing off) dan "Deny" menutupnya dengan hanya cookie essential; pembukaan dialog itu sendiri bukan animasi berwaktu | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 6 | Pill navigasi bawah mengikuti scroll | scroll | Pill navigasi bawah ("Intro / About / Solutions / Cases 20 / Blog") mengikuti posisi scroll, dengan section saat ini di-highlight | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 7 | Elemen video di homepage | auto | Tidak ada video terlihat di homepage; tidak ada elemen video atau canvas di halaman | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 8 | Scroll reveals | scroll | Tidak ada yang terdeteksi: section cases, services, partners, team, dan blog tiba sudah terbentuk penuh di tiap lompatan scroll | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 9 | Custom cursor halus | mouse | Kursor kustom halus menghias tanpa menggantikan kursor sistem; perilaku tidak terverifikasi | tidak tercatat | TIDAK terverifikasi di observasi |
| 10 | Service rows bernomor highlight saat hover | hover | Baris service (00–06) ter-highlight saat hover dan berupa tautan nyata | tidak tercatat | TIDAK terverifikasi di observasi |
| 11 | Case cards lift sedikit saat hover | hover | Kartu case terangkat sedikit saat hover; hover state tidak tercatat | tidak tercatat | TIDAK terverifikasi di observasi |
| 12 | Case cards diulang sebagai marquee/loop di DOM | auto | Kartu case terulang di DOM seperti marquee/loop (fetch); apakah marquee bergerak tidak tercatat; tidak ada gerakan marquee yang terdeteksi di observasi batch 5 | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati deret kartu case, cek apakah bergerak sebagai marquee |
| 13 | Loader/preloader | load | Tidak diketahui apakah ada loader saat halaman dimuat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: muat ulang homepage dan amati frame pertama |
| 14 | Perilaku header saat scroll | scroll | Tidak diketahui apakah header fixed, menyusut, atau hilang saat scroll | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll homepage dan amati header |
| 15 | Hover state sistematis (case cards, service rows) | hover | Hover state tidak tercatat sistematis | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: hover tiap komponen utama dan catat perubahannya |

## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di situs ini. Satu-satunya alur: navigasi — klik tautan nav → halaman terkait (homepage / About / Cases / Blog); klik "More about us" → About; klik "To all cases" → halaman Cases; klik "Meet everyone" → About; klik service row → halaman detail service (tidak dibangun); klik toggle Dark/Light → tema berganti; klik DE/EN → ganti bahasa (halaman Jerman tidak dibangun pada pass ini).
- Tidak ada form yang dikirim saat observasi; tidak ada transaksi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (text fetch Tole + browser Fase 0). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop. Nav ganda di DOM (desktop + mobile copies) mengindikasikan mobile nav ada (per Tole §5), tapi rendering-nya TIDAK terverifikasi.
- Replika memakai fallback responsif dasar (nav membungkus, kartu menumpuk di layar sempit) — ini ASUMSI, bukan hasil observasi; dicatat sebagai perbedaan di laporan verifikasi.

## 11. YANG TIDAK ADA
- Tidak ada video di homepage (Fase 0); tidak ada audio, peta, atau embed 3D yang teramati.
- Tidak ada form, kolom pencarian, keranjang, atau checkout.
- Tidak ada popup/modal selain banner cookie Usercentrics.
- Tidak ada newsletter signup yang teramati.
- Tidak ada testimonial di homepage (Fase 0).
- Tidak ada tombol CTA di hero selain tautan "More about us" (per Tole).
- Tidak ada kolom footer konvensional (Fase 0); tidak ada baris copyright yang tercatat.
- Tidak ada harga, statistik, atau angka lain selain badge "Cases 20" dan nomor services 00–06.
- Tidak ada showreel, pricing, atau testimoni — JANGAN tambah (generation prompt format lama Tole sudah benar pada poin ini).
- Penyimpangan SADAR dari generation prompt format lama Tole (bagian "ROBUSTNESS" dan rekomendasi auditnya): prompt lama menyuruh MENAMBAH pause control untuk rotating word, MENAMBAH accessible label untuk badge, MERENDER nama partner sebagai teks, MENAMBAH custom cursor, dan membangun sebagai SINGLE-PAGE. Itu instruksi format audit lama, BUKAN situs asli. Aturan Moy melarang menambah/mengubah: replika TIDAK menambah pause control, TIDAK merender nama partner, TIDAK menambah custom cursor, dan dibangun MULTI-PAGE. Switch DE/EN BUKAN tambahan — switch itu teramati live di Fase 0.

## 12. YANG BELUM PASTI
- KONFLIK TEMA: catatan Tole mendeskripsikan situs sebagai "clean, light, editorial agency site" (dari text fetch, tanpa observasi visual warna). Fase 0 (browser live) mencatat "Tema gelap sebagai default dengan tombol toggle Dark/Light eksplisit". Build mengikuti Fase 0 (gelap default + toggle fungsional). Perlu cek ulang live untuk memastikan tampilan default dan tampilan mode terang.
- KONFLIK PARAGRAF INTRO HERO: Tole (versi Inggris panjang, "…creative approaches. Together, we create digital products and customer experiences that generate relevance, resonance and results. Our interdisciplinary team is based in Ludwigsburg near Stuttgart and forms the foundation for everything we do.") vs Fase 0 (versi pendek, "…strong aesthetics to craft digital products that users love. We are passionate about what we do – and we do it well."). Build mengikuti Fase 0. Kemungkinan copy /en berubah sejak fetch Tole, atau Tole menerjemahkan dari Jerman; perlu cek ulang live.
- KONFLIK PARAGRAF ABOUT: Tole ("…make great digital products possible. We are not just a team, but many perspectives that complement each other.") vs Fase 0 ("…make great digital products. People with a passion for details, high standards and honest communication."). Build mengikuti Fase 0. Perlu cek ulang live; mungkin kalimat Tole berasal dari bagian lain halaman About.
- KONFLIK NAV: Tole mencatat 5 item tanpa "Contact"; Fase 0 mencatat 6 item termasuk "Contact". Build mengikuti Fase 0 (6 item).
- Badge "Cases 20": hanya dicatat Tole; Fase 0 tidak menyebut badge. Diikutsertakan per Tole; perlu konfirmasi live apakah badge masih tampil dan apakah angkanya masih 20.
- Rotating word hero: diklaim Tole; kata alternatif, urutan, dan durasi TIDAK tercatat; Fase 0 tidak mencatat rotasi. Replika statis. Perlu observasi live beberapa detik untuk mencatat kata-kata rotasi dan keadaan akhirnya.
- Custom cursor & animasi (filter Godly: animation, custom-cursor): tidak terverifikasi di kedua sumber. Perlu observasi visual live.
- Semua nilai hex di section 3: PERKIRAAN VISUAL untuk replika, bukan dari stylesheet dan bukan third-party reported (tidak ada pihak ketiga yang melaporkan hex/font situs ini). Nilai mode terang tidak teramati rinci. Label tombol toggle Dark/Light persis ("Dark / Light" di replika) adalah pendekatan.
- Nama font: tidak ada yang dipublikasikan/dilaporkan; system sans stack di replika adalah pendekatan. Berat font headline/body tidak tercatat.
- URL halaman Cases: tidak tercatat persis (hanya diketahui ada dari nav). Replika memakai cases.html; URL asli perlu diverifikasi.
- Isi halaman Cases selain 4 case tercatat: total 20 cases (badge nav); 16 case lainnya (judul, tags, deskripsi, gambar) TIDAK tercatat.
- Halaman Blog (Seek+Find): hanya heading + 1 post pertama tercatat ("Unic x Threadline East - Two paths become one", 17.09.2025). Post lain dan isi halaman TIDAK tercatat; halaman tidak dibangun pada pass ini.
- Halaman Services (/services): isi tercatat sebagian dari search-indexed content (lihat §7.10) — eyebrow, heading, copy, tiga pilar, catatan partner Mayd — tapi TIDAK dibangun pada pass ini (di luar urutan replikasi Fase 0); perlu observasi live sebelum dibangun.
- Halaman Contact terpisah: item nav ada (Fase 0) tapi halaman/kontennya TIDAK tercatat; kontak di replika hanya blok footer "Seek+ Find".
- Halaman Jerman (/): copy Jerman hero + services tercatat di Tole, tapi halaman Jerman TIDAK dibangun pada pass ini; switch DE di replika menaut ke "#" dengan komentar.
- Halaman detail tiap service (00–06) dan tiap case: tidak dibangun (isi tidak tercatat); tautan memakai href "#" dengan komentar.
- Partners, Clients, Friends: nama-nama partner/klien TIDAK tercatat (tidak muncul sebagai teks di fetch).
- Kutipan "Anni — User Experience Designer": kutipan satu barisnya TIDAK tercatat (hanya nama + peran).
- Paragraf penutup Services versi Inggris: hanya kalimat pertama yang tercatat dalam bahasa Inggris; kalimat lanjutannya hanya ada dalam bahasa Jerman.
- Isi body banner cookie Usercentrics + label tombolnya TIDAK tercatat (hanya heading "First things first.").
- Judul halaman (title tag), perilaku header saat scroll, alignment eksplisit, radius sudut, bayangan: tidak tercatat.
- Loader/preloader: tidak disebutkan di kedua sumber — tidak terverifikasi apakah ada; jangan asumsikan.
- Layout tablet/mobile: belum terverifikasi. Gaya fotografi case imagery: tidak bisa diperiksa dari text fetch.
- Foto/gambar berhak cipta: tidak bisa disalin mentah — replika memakai stand-in gradien, dicatat sebagai perbedaan di laporan verifikasi.
- Konten dinamis: tidak ada live data yang teramati; nilai yang ditampilkan adalah snapshot observasi 22 Nov 2026.

- REVISI §8A 23 Nov 2026 (observasi live batch 5, cloud browser): rotating word TERBUKTI ADA — klaim lama bahwa kata alternatif tidak tercatat dan Fase 0 yang mencatat headline statis DIBANTAH: kata terakhir berputar "Insights." → "Conversations." → "Apps." → "Platforms." → "Experiences." dengan jeda kosong sesaat; klaim lama tentang timer pelan dan jeda saat hover/focus TIDAK terverifikasi di observasi (interval tidak diukur, berubah setidaknya sekali dalam ~4 detik; jeda hover tidak teramati).
- REVISI §8A 23 Nov 2026: toggle Dark/Light terverifikasi sebagai flip instan seluruh halaman via klik "light" di panel service (kanan bawah); foto tim dan kartu blog tidak berubah saat flip; pill toggle berbalik sehingga "light" terisi hitam; tidak ada fade bertahap yang tertangkap.
- KONFLIK BARU — DIALOG COOKIE: Fase 0 mencatat heading banner "First things first.", observasi batch 5 mencatat dialog Usercentrics ("Cookie yes or no?") dengan "Adjust cookies" (panel settings: Essential on, Marketing off) dan "Deny" (hanya cookie essential). Perlu cek ulang live heading/body/label mana yang tampil saat ini.
- RENDERING FAILURE SESI BATCH 5 (bukan bukti gambar tidak ada): kartu case ditix/Neohaus/Creditplus/The Süden dan semua kartu blog "Seek+ Find" berupa persegi abu gelap solid tanpa gambar (0 gambar ter-decode saat load), sementara foto tim ter-load belakangan (5–6 ter-decode); tidak ada teks error.
- REVISI §8A 23 Nov 2026: custom cursor, highlight service rows saat hover, dan lift case cards saat hover tetap TIDAK terverifikasi di observasi; marquee case cards, loader/preloader, perilaku header saat scroll, dan hover state sistematis tetap BELUM TERAMATI. Masih belum teramati: interval rotasi headline dan transisi kata (fade/slide/out-gap), durasi/easing slide panel service dan carousel tim, serta penyebab gambar case/blog blank di sesi ini.
